import ragData from "@/rag/rag-data.json";
import { projects } from "@/data/projects";

export type KnowledgeEntry = {
  id: string;
  title: string;
  content: string;
};

const projectEntries: KnowledgeEntry[] = projects.map((p) => ({
  id: `project_${p.title.toLowerCase().replace(/[^a-z0-9]+/g, "_")}`,
  title: `${p.title} (project)`,
  content: [
    p.details ?? p.subtitle,
    `Built with: ${p.stack.trim()}.`,
    p.liveUrl ? `Live demo: ${p.liveUrl}` : null,
    `GitHub: ${p.githubUrl}`,
  ]
    .filter(Boolean)
    .join(" "),
}));

// Everything the chatbot knows: general notes from rag-data.json plus every
// project from src/data/projects.ts
export const knowledgeEntries: KnowledgeEntry[] = [
  ...(ragData as KnowledgeEntry[]),
  ...projectEntries,
];
