export interface RecommendationRequest {
  student_interest: string;
  top_n?: number;
}

export interface ResearchTopicRecommendation {
  title: string;
  description: string;
  domain: string;
  similarity_score: number;
  explanation?: string;
}

export interface RecommendationResponse {
  predicted_domain?: string;
  recommendations: ResearchTopicRecommendation[];
}

export type RecommendationErrorCode =
  | "NOT_CONFIGURED"
  | "NETWORK_ERROR"
  | "TIMEOUT"
  | "HTTP_ERROR"
  | "INVALID_RESPONSE"
  | "EMPTY_RESPONSE";

export interface ServiceErrorDetails {
  code: RecommendationErrorCode;
  message: string;
  status?: number;
  hint?: string;
}

/**
 * Placeholder types prepared for upcoming agents.
 * No fake backend responses are generated for these agents.
 */
export interface ProposalAnalysisRequest {
  proposal_text: string;
}

export interface LiteratureDiscoveryRequest {
  research_topic: string;
  max_results?: number;
}
