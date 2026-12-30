"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AlertTriangle, ArrowLeft, Sparkles } from "lucide-react";
import {
  AIAgentServiceError,
  getTopicRecommendations,
  isAIApiConfigured,
} from "@/services/ai-agent.service";
import { getAgentById } from "@/lib/agents";
import { addHistoryEntry } from "@/hooks/useChatHistory";
import type {
  RecommendationResponse,
  ServiceErrorDetails,
} from "@/types/recommendation";
import { Badge } from "@/components/ui/Badge";
import { AgentSelector } from "@/components/agents/AgentSelector";
import { InterestForm } from "@/components/research-topic/InterestForm";
import { RecommendationResults } from "@/components/research-topic/RecommendationResults";

const RESEARCH_TOPIC_AGENT = getAgentById("research-topic")!;

export function ResearchTopicWorkspace() {
  const searchParams = useSearchParams();
  const initialInterest = searchParams.get("interest") ?? "";

  const [interest, setInterest] = useState(initialInterest);
  const [topN, setTopN] = useState(5);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<ServiceErrorDetails | null>(null);
  const [result, setResult] = useState<RecommendationResponse | null>(null);
  const [submittedInterest, setSubmittedInterest] = useState<string | null>(
    null
  );

  const apiConfigured = isAIApiConfigured();

  useEffect(() => {
    if (initialInterest) {
      setInterest(initialInterest);
    }
  }, [initialInterest]);

  const handleSubmit = async () => {
    const trimmed = interest.trim();
    if (!trimmed) {
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await getTopicRecommendations({
        student_interest: trimmed,
        top_n: topN,
      });

      setResult(response);
      setSubmittedInterest(trimmed);

      addHistoryEntry({
        agentId: RESEARCH_TOPIC_AGENT.id,
        agentName: RESEARCH_TOPIC_AGENT.name,
        query: trimmed,
        response,
      });
    } catch (err) {
      setResult(null);
      if (err instanceof AIAgentServiceError) {
        setError(err.details);
      } else {
        setError({
          code: "NETWORK_ERROR",
          message: "An unexpected error occurred while contacting the AI service.",
          hint: "Please check your connection and try again.",
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setInterest("");
    setResult(null);
    setError(null);
    setSubmittedInterest(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Link
          href="/agents"
          className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to AI Agents
        </Link>
        <AgentSelector />
      </div>

      {/* Agent header */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-indigo-100 bg-indigo-50 text-indigo-600">
              <Sparkles className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-xl font-semibold tracking-tight text-slate-900">
                  {RESEARCH_TOPIC_AGENT.name}
                </h2>
                <Badge variant="emerald">Available</Badge>
              </div>
              <p className="mt-1.5 max-w-2xl text-sm leading-6 text-slate-600">
                {RESEARCH_TOPIC_AGENT.longDescription}
              </p>
            </div>
          </div>

          <span className="inline-flex w-fit shrink-0 items-center rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] text-slate-500">
            {RESEARCH_TOPIC_AGENT.endpoint}
          </span>
        </div>
      </section>

      {/* Notice when environment variable is missing */}
      {!apiConfigured && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/80 px-5 py-4"
        >
          <AlertTriangle
            className="mt-0.5 h-5 w-5 shrink-0 text-amber-600"
            aria-hidden="true"
          />
          <div className="min-w-0 text-sm">
            <p className="font-semibold text-amber-900">
              AI service is not configured yet
            </p>
            <p className="mt-1 leading-6 text-amber-800">
              The{" "}
              <code className="rounded bg-amber-100/90 px-1.5 py-0.5 font-mono text-xs text-amber-950">
                NEXT_PUBLIC_AI_API_URL
              </code>{" "}
              environment variable is not set. Add it to{" "}
              <code className="rounded bg-amber-100/90 px-1.5 py-0.5 font-mono text-xs text-amber-950">
                .env.local
              </code>{" "}
              pointing to your running FastAPI server, then restart the app to
              receive live recommendations.{" "}
              <Link
                href="/about#configuration"
                className="font-medium underline decoration-amber-400 underline-offset-4 hover:decoration-amber-700"
              >
                Setup guide
              </Link>
            </p>
          </div>
        </div>
      )}

      {/* Interest input form */}
      <InterestForm
        interest={interest}
        topN={topN}
        isLoading={isLoading}
        onInterestChange={setInterest}
        onTopNChange={setTopN}
        onSubmit={handleSubmit}
        onReset={handleReset}
        hasResults={result !== null || error !== null}
      />

      {/* Results / loading / error / empty state */}
      <RecommendationResults
        isLoading={isLoading}
        error={error}
        result={result}
        submittedInterest={submittedInterest}
      />
    </div>
  );
}
