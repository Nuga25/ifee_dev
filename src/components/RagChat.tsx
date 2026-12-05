"use client";

import { useState, useRef, useEffect } from "react";
import ReactMarkdown from "react-markdown";

interface Message {
  sender: "user" | "bot";
  text: string;
  isError?: boolean;
}

// How many earlier messages to send so the bot can follow up on them
const HISTORY_LENGTH = 6;
const MAX_QUERY_LENGTH = 500;
const GENERIC_ERROR = "Sorry, something went wrong. Please try again.";

export default function RagChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages]);

  async function sendMessage() {
    const userQuery = input.trim();
    if (!userQuery || loading) return;

    // Earlier exchanges, minus error notices, so follow-ups have context
    const history = messages
      .filter((m) => m.text && !m.isError)
      .slice(-HISTORY_LENGTH)
      .map((m) => ({
        role: m.sender === "user" ? "user" : "model",
        text: m.text,
      }));

    setMessages((prev) => [
      ...prev,
      { sender: "user", text: userQuery },
      { sender: "bot", text: "" },
    ]);
    setInput("");
    setLoading(true);

    const updateBotMessage = (message: Omit<Message, "sender">) =>
      setMessages((prev) => [
        ...prev.slice(0, -1),
        { sender: "bot", ...message },
      ]);

    let accumulatedText = "";

    try {
      const res = await fetch("/api/rag", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query: userQuery, history }),
      });

      if (!res.ok || !res.body) {
        const data = await res.json().catch(() => null);
        updateBotMessage({ text: data?.error || GENERIC_ERROR, isError: true });
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        accumulatedText += decoder.decode(value, { stream: true });
        updateBotMessage({ text: accumulatedText });
      }

      if (!accumulatedText) {
        updateBotMessage({ text: GENERIC_ERROR, isError: true });
      }
    } catch (err) {
      console.error(err);
      // Keep whatever arrived before the connection dropped
      updateBotMessage(
        accumulatedText
          ? {
              text: `${accumulatedText}\n\n_The response was cut off. Please try again._`,
            }
          : { text: GENERIC_ERROR, isError: true }
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col h-[330px] w-full">
      {/* CHAT WINDOW */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto bg-white/5 border border-white/10 rounded-lg p-4 space-y-4"
      >
        {messages.length === 0 && (
          <p className="text-gray-400 text-sm text-center mt-10">
            Ask me anything about Ifeoluwa 👩🏽‍💻✨
          </p>
        )}

        {messages.map((msg, i) => (
          <div
            key={i}
            className={`max-w-[80%] px-3 py-2 rounded-lg text-sm ${
              msg.sender === "user"
                ? "bg-my-primary/20 ml-auto border border-my-primary/40"
                : "bg-white/10 border border-white/20"
            }`}
          >
            {msg.sender === "bot" ? (
              <div
                className="prose prose-invert prose-sm max-w-none
                prose-p:my-1 prose-ul:my-1 prose-ol:my-1 prose-li:my-0
                prose-strong:text-my-primary prose-a:text-my-primary"
              >
                <ReactMarkdown>
                  {msg.text || (loading && i === messages.length - 1 ? "●" : "")}
                </ReactMarkdown>
              </div>
            ) : (
              msg.text
            )}
          </div>
        ))}
      </div>

      {/* INPUT BAR */}
      <div className="mt-3 flex items-center gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          disabled={loading}
          maxLength={MAX_QUERY_LENGTH}
          aria-label="Ask a question"
          className="flex-1 p-2 text-sm bg-white/10 border border-white/20 rounded-lg outline-none disabled:opacity-50"
          placeholder="Ask a question..."
        />

        <button
          onClick={sendMessage}
          disabled={loading}
          className="px-4 py-2 bg-my-primary text-black font-semibold rounded-lg hover:opacity-90 transition disabled:opacity-50"
        >
          Send
        </button>
      </div>
    </div>
  );
}