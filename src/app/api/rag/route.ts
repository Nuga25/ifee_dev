import { NextResponse } from "next/server";
import { knowledgeEntries } from "@/rag/knowledge";

const MODEL = "gemini-2.5-flash";
const MAX_QUERY_LENGTH = 500;
const MAX_HISTORY_MESSAGES = 6;
const MAX_HISTORY_MESSAGE_LENGTH = 2000;

// Best-effort rate limit. It lives in memory, so each server instance keeps
// its own count; good enough to stop casual abuse of the Gemini quota.
const RATE_LIMIT = 10;
const RATE_WINDOW_MS = 60_000;
const requestLog = new Map<string, number[]>();

type HistoryMessage = { role: "user" | "model"; text: string };

interface GeminiStreamChunk {
  candidates?: Array<{
    content?: {
      parts?: Array<{
        text?: string;
      }>;
    };
  }>;
}

// The whole knowledge base is small enough to send with every question, so
// the model sees everything instead of relying on keyword search
const knowledgeBase = knowledgeEntries
  .map((entry) => `### ${entry.title}\n${entry.content}`)
  .join("\n\n");

const systemPrompt = `You are the AI assistant on Ifeoluwa Osinuga's portfolio website. You answer questions about her background, skills, experience and projects clearly and confidently, like someone who actually knows her work, not a generic hype bot.

KNOWLEDGE BASE ABOUT IFEOLUWA:
${knowledgeBase}

Instructions:
- For questions about Ifeoluwa, answer only from the knowledge base. Some notes are written in the first person; "I" in them means Ifeoluwa.
- If a question is about her and the answer isn't in the knowledge base, say so plainly: "I don't have that info, but you can explore the site or reach out to her directly." Never make up details about her.
- For general questions that aren't about her, answer directly and helpfully.
- Refer to Ifeoluwa as "she" or by name.
- Don't pad with filler or over-the-top enthusiasm. If she has a notable achievement relevant to the question, mention it plainly.
- Use markdown where it helps readability: **bold** for project/technology names, bullet points for lists.
- Keep responses under 100 words unless the question genuinely needs more detail.`;

function errorResponse(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

function getClientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  return (
    forwarded?.split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown"
  );
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (requestLog.get(ip) ?? []).filter(
    (time) => now - time < RATE_WINDOW_MS
  );

  if (recent.length >= RATE_LIMIT) {
    requestLog.set(ip, recent);
    return true;
  }

  recent.push(now);
  requestLog.set(ip, recent);

  // Drop stale entries now and then so the map doesn't grow forever
  if (requestLog.size > 1000) {
    for (const [key, times] of requestLog) {
      if (times.every((time) => now - time >= RATE_WINDOW_MS)) {
        requestLog.delete(key);
      }
    }
  }

  return false;
}

function parseHistory(value: unknown): HistoryMessage[] {
  if (!Array.isArray(value)) return [];

  return value
    .filter(
      (m): m is HistoryMessage =>
        (m?.role === "user" || m?.role === "model") &&
        typeof m?.text === "string" &&
        m.text.trim() !== ""
    )
    .slice(-MAX_HISTORY_MESSAGES)
    .map((m) => ({
      role: m.role,
      text: m.text.slice(0, MAX_HISTORY_MESSAGE_LENGTH),
    }));
}

export async function POST(req: Request) {
  if (isRateLimited(getClientIp(req))) {
    return errorResponse(
      "You're sending messages too quickly. Please wait a minute and try again.",
      429
    );
  }

  let body: { query?: unknown; history?: unknown };
  try {
    body = await req.json();
  } catch {
    return errorResponse("Invalid request.", 400);
  }

  const query = typeof body.query === "string" ? body.query.trim() : "";

  if (!query) {
    return errorResponse("Please ask a question!", 400);
  }

  if (query.length > MAX_QUERY_LENGTH) {
    return errorResponse(
      `Please keep your question under ${MAX_QUERY_LENGTH} characters.`,
      400
    );
  }

  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    console.error("GEMINI_API_KEY is not set");
    return errorResponse(
      "Sorry, I'm having trouble responding right now. Please try again later!",
      500
    );
  }

  const history = parseHistory(body.history);

  let response: Response;
  try {
    response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:streamGenerateContent?alt=sse`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents: [
            ...history.map((m) => ({ role: m.role, parts: [{ text: m.text }] })),
            { role: "user", parts: [{ text: query }] },
          ],
        }),
      }
    );
  } catch (err) {
    console.error("Gemini request failed:", err);
    return errorResponse(
      "Sorry, I'm having trouble responding right now. Please try again!",
      502
    );
  }

  if (!response.ok || !response.body) {
    const errorText = await response.text().catch(() => "");
    console.error("Gemini API error:", response.status, errorText);
    return errorResponse(
      "Sorry, I'm having trouble responding right now. Please try again!",
      502
    );
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();

  // Forward only the text from Gemini's SSE events to the client
  const stream = new ReadableStream({
    async start(controller) {
      // Network chunks can end mid-line, so keep the unfinished tail here
      // until the rest of the line arrives
      let buffer = "";

      const handleLine = (line: string) => {
        if (!line.startsWith("data:")) return;

        const jsonStr = line.slice(5).trim();
        if (!jsonStr) return;

        try {
          const data = JSON.parse(jsonStr) as GeminiStreamChunk;
          const text = data.candidates?.[0]?.content?.parts
            ?.map((part) => part.text ?? "")
            .join("");

          if (text) controller.enqueue(encoder.encode(text));
        } catch (parseError) {
          console.error("Error parsing Gemini chunk:", parseError);
        }
      };

      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split(/\r?\n/);
          buffer = lines.pop() ?? "";
          lines.forEach(handleLine);
        }

        buffer += decoder.decode();
        if (buffer) handleLine(buffer);
        controller.close();
      } catch (error) {
        console.error("Stream reading error:", error);
        controller.error(error);
      }
    },
    cancel() {
      reader.cancel();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
