import type {
  LiteratureDiscoveryRequest,
  ProposalAnalysisRequest,
  RecommendationRequest,
  RecommendationResponse,
  ResearchTopicRecommendation,
  ServiceErrorDetails,
} from "@/types/recommendation";

const REQUEST_TIMEOUT_MS = 30_000;

/**
 * Custom error class thrown by the AI agent service so UI components
 * can display clear, contextual error messages without knowing HTTP details.
 */
export class AIAgentServiceError extends Error {
  readonly details: ServiceErrorDetails;

  constructor(details: ServiceErrorDetails) {
    super(details.message);
    this.name = "AIAgentServiceError";
    this.details = details;
  }
}

/**
 * Reads and normalizes the configured AI API base URL from the environment.
 * Returns null if the variable is not configured.
 */
export function getAIApiBaseUrl(): string | null {
  const raw = process.env.NEXT_PUBLIC_AI_API_URL?.trim();
  if (!raw) {
    return null;
  }
  return raw.replace(/\/+$/, "");
}

export function isAIApiConfigured(): boolean {
  return getAIApiBaseUrl() !== null;
}

/**
 * Formats the configured API URL safely for display (protocol + host only).
 */
export function getAIApiDisplayHost(): string | null {
  const baseUrl = getAIApiBaseUrl();
  if (!baseUrl) {
    return null;
  }
  try {
    const parsed = new URL(baseUrl);
    return parsed.origin;
  } catch {
    return baseUrl;
  }
}

function isValidRecommendation(
  item: unknown
): item is ResearchTopicRecommendation {
  if (typeof item !== "object" || item === null) {
    return false;
  }
  const candidate = item as Record<string, unknown>;
  return (
    typeof candidate.title === "string" &&
    candidate.title.trim().length > 0 &&
    typeof candidate.description === "string" &&
    typeof candidate.domain === "string" &&
    typeof candidate.similarity_score === "number" &&
    Number.isFinite(candidate.similarity_score) &&
    (candidate.explanation === undefined ||
      typeof candidate.explanation === "string")
  );
}

function parseRecommendationResponse(payload: unknown): RecommendationResponse {
  if (typeof payload !== "object" || payload === null) {
    throw new AIAgentServiceError({
      code: "INVALID_RESPONSE",
      message: "The AI service returned an unexpected response format.",
      hint: "Expected a JSON object containing a 'recommendations' array.",
    });
  }

  const record = payload as Record<string, unknown>;

  if (!Array.isArray(record.recommendations)) {
    throw new AIAgentServiceError({
      code: "INVALID_RESPONSE",
      message:
        "The AI service response did not include a valid recommendations list.",
      hint: "Verify that POST /recommend returns { predicted_domain?, recommendations: [...] }.",
    });
  }

  if (record.recommendations.length === 0) {
    throw new AIAgentServiceError({
      code: "EMPTY_RESPONSE",
      message: "No matching research topics were returned for this interest.",
      hint: "Try adding more detail about your preferred problem area, technology, or domain.",
    });
  }

  const validRecommendations = record.recommendations.filter(
    isValidRecommendation
  );

  if (validRecommendations.length === 0) {
    throw new AIAgentServiceError({
      code: "INVALID_RESPONSE",
      message:
        "The recommendations returned by the AI service could not be parsed.",
      hint: "Each item should include title, description, domain, and numeric similarity_score.",
    });
  }

  const predictedDomain =
    typeof record.predicted_domain === "string" &&
    record.predicted_domain.trim().length > 0
      ? record.predicted_domain.trim()
      : undefined;

  return {
    predicted_domain: predictedDomain,
    recommendations: validRecommendations,
  };
}

/**
 * Calls the Python Research Topic Recommendation Agent exposed via FastAPI.
 * Endpoint: POST {NEXT_PUBLIC_AI_API_URL}/recommend
 */
export async function getTopicRecommendations(
  request: RecommendationRequest
): Promise<RecommendationResponse> {
  const baseUrl = getAIApiBaseUrl();

  if (!baseUrl) {
    throw new AIAgentServiceError({
      code: "NOT_CONFIGURED",
      message: "The AI service has not been configured.",
      hint: "Set NEXT_PUBLIC_AI_API_URL in your .env.local file to your FastAPI base URL and restart the dev server.",
    });
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  let response: Response;
  try {
    response = await fetch(`${baseUrl}/recommend`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        student_interest: request.student_interest.trim(),
        top_n: request.top_n ?? 5,
      }),
      signal: controller.signal,
    });
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      throw new AIAgentServiceError({
        code: "TIMEOUT",
        message: "The request to the AI service timed out.",
        hint: "The Python backend or Colab tunnel may be busy or waking up. Please try again in a moment.",
      });
    }

    throw new AIAgentServiceError({
      code: "NETWORK_ERROR",
      message: "Unable to reach the AI recommendation service.",
      hint: "Confirm that your Google Colab FastAPI server and public tunnel are running, CORS is enabled, and NEXT_PUBLIC_AI_API_URL is up to date.",
    });
  } finally {
    clearTimeout(timeoutId);
  }

  if (!response.ok) {
    let serverDetail: string | undefined;
    try {
      const errorBody = (await response.json()) as Record<string, unknown>;
      if (typeof errorBody.detail === "string") {
        serverDetail = errorBody.detail;
      } else if (typeof errorBody.message === "string") {
        serverDetail = errorBody.message;
      }
    } catch {
      // Ignore JSON parsing failure for non-JSON error responses.
    }

    throw new AIAgentServiceError({
      code: "HTTP_ERROR",
      status: response.status,
      message:
        serverDetail ||
        `The AI service returned an error (HTTP ${response.status}).`,
      hint:
        response.status === 404
          ? "Check that the FastAPI server exposes the POST /recommend endpoint."
          : response.status >= 500
          ? "Check your Python FastAPI logs in Google Colab for runtime errors."
          : "Verify the request payload matches the expected API schema.",
    });
  }

  let data: unknown;
  try {
    data = await response.json();
  } catch {
    throw new AIAgentServiceError({
      code: "INVALID_RESPONSE",
      message: "The AI service returned a response that is not valid JSON.",
      hint: "Ensure the tunnel is not returning an HTML interstitial page or error screen.",
    });
  }

  return parseRecommendationResponse(data);
}

/**
 * Integration stub for Agent 2: Research Proposal Analysis Agent.
 * Not yet connected to a live FastAPI endpoint.
 */
export async function analyzeProposal(
  _request: ProposalAnalysisRequest
): Promise<never> {
  void _request;
  throw new AIAgentServiceError({
    code: "NOT_CONFIGURED",
    message: "The Research Proposal Analysis Agent is not available yet.",
    hint: "Connect POST /analyze-proposal in src/services/ai-agent.service.ts when the backend endpoint is ready.",
  });
}

/**
 * Integration stub for Agent 3: Literature Discovery Agent.
 * Not yet connected to a live FastAPI endpoint.
 */
export async function discoverLiterature(
  _request: LiteratureDiscoveryRequest
): Promise<never> {
  void _request;
  throw new AIAgentServiceError({
    code: "NOT_CONFIGURED",
    message: "The Literature Discovery Agent is not available yet.",
    hint: "Connect POST /discover-literature in src/services/ai-agent.service.ts when the backend endpoint is ready.",
  });
}
