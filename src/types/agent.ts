export type AgentId =
  | "research-topic"
  | "proposal-analysis"
  | "literature-discovery";

export type AgentStatus = "available" | "coming-soon";

export interface AIAgent {
  id: AgentId;
  name: string;
  shortName: string;
  description: string;
  longDescription: string;
  status: AgentStatus;
  href: string;
  endpoint: string;
  capabilities: string[];
  icon: "sparkles" | "file-search" | "book-open";
}

export interface AgentHistoryEntry<TResponse = unknown> {
  id: string;
  agentId: AgentId;
  agentName: string;
  query: string;
  createdAt: string;
  response: TResponse;
}
