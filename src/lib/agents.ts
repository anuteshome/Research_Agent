import type { AIAgent } from "@/types/agent";

export const AI_AGENTS: AIAgent[] = [
  {
    id: "research-topic",
    name: "Research Topic Recommendation Agent",
    shortName: "Topic Recommender",
    description:
      "Discover relevant undergraduate research topics based on your academic interests.",
    longDescription:
      "Powered by Sentence Transformers, cosine similarity, and domain classification in Python. Describe your interests and receive ranked topic suggestions matched to your academic direction.",
    status: "available",
    href: "/agents/research-topic",
    endpoint: "POST /recommend",
    capabilities: [
      "Semantic matching against curated undergraduate topics",
      "Predicted research domain classification",
      "Cosine similarity scoring for each recommendation",
      "Configurable number of returned recommendations",
    ],
    icon: "sparkles",
  },
  {
    id: "proposal-analysis",
    name: "Research Proposal Analysis Agent",
    shortName: "Proposal Analyzer",
    description:
      "Analyze research proposals and receive feedback about structure, clarity, research objectives and methodology.",
    longDescription:
      "This agent will review draft undergraduate research proposals and provide structured feedback on problem statements, clarity, objectives, and methodology alignment once its FastAPI endpoint is deployed.",
    status: "coming-soon",
    href: "/agents/proposal-analysis",
    endpoint: "POST /analyze-proposal",
    capabilities: [
      "Structural review of standard academic proposal sections",
      "Clarity and coherence feedback on problem statements",
      "Alignment check between objectives and methodology",
      "Actionable revision suggestions before supervisor submission",
    ],
    icon: "file-search",
  },
  {
    id: "literature-discovery",
    name: "Literature Discovery Agent",
    shortName: "Literature Finder",
    description:
      "Discover related academic research and explore relevant literature for your research topic.",
    longDescription:
      "This agent will help students locate relevant papers, foundational works, and emerging studies aligned with their chosen research topic once its FastAPI endpoint is deployed.",
    status: "coming-soon",
    href: "/agents/literature-discovery",
    endpoint: "POST /discover-literature",
    capabilities: [
      "Semantic discovery of related academic literature",
      "Topic-aligned reading recommendations",
      "Key themes and research gap exploration",
      "Structured references ready for thesis review",
    ],
    icon: "book-open",
  },
];

export function getAgentById(id: AIAgent["id"]): AIAgent | undefined {
  return AI_AGENTS.find((agent) => agent.id === id);
}
