import Link from "next/link";
import { AlertCircle, Compass, Loader2, Sparkles } from "lucide-react";
import type {
  RecommendationResponse,
  ServiceErrorDetails,
} from "@/types/recommendation";
import { Badge } from "@/components/ui/Badge";
import { RecommendationCard } from "@/components/research-topic/RecommendationCard";

interface RecommendationResultsProps {
  isLoading: boolean;
  error: ServiceErrorDetails | null;
  result: RecommendationResponse | null;
  submittedInterest: string | null;
}

export function RecommendationResults({
  isLoading,
  error,
  result,
  submittedInterest,
}: RecommendationResultsProps) {
  if (isLoading) {
    return (
      <section
        className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-14 text-center shadow-xs"
        aria-live="polite"
        aria-busy="true"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
          <Loader2 className="h-6 w-6 animate-spin" aria-hidden="true" />
        </div>
        <h2 className="mt-4 text-base font-semibold text-slate-900">
          Generating research topic recommendations
        </h2>
        <p className="mt-1.5 max-w-md text-sm text-slate-500">
          Waiting for a response from your Python AI agent. This may take a few
          seconds if the Google Colab service is processing embeddings.
        </p>
      </section>
    );
  }

  if (error) {
    const isConfigError = error.code === "NOT_CONFIGURED";
    return (
      <section
        role="alert"
        className={`rounded-xl border p-5 sm:p-6 ${
          isConfigError
            ? "border-amber-200 bg-amber-50/70"
            : "border-rose-200 bg-rose-50/70"
        }`}
      >
        <div className="flex items-start gap-3">
          <AlertCircle
            className={`mt-0.5 h-5 w-5 shrink-0 ${
              isConfigError ? "text-amber-600" : "text-rose-600"
            }`}
            aria-hidden="true"
          />
          <div className="min-w-0 flex-1">
            <h2
              className={`text-sm font-semibold ${
                isConfigError ? "text-amber-900" : "text-rose-900"
              }`}
            >
              {error.message}
            </h2>
            {error.hint && (
              <p
                className={`mt-1.5 text-sm leading-6 ${
                  isConfigError ? "text-amber-800" : "text-rose-800"
                }`}
              >
                {error.hint}
              </p>
            )}
            {isConfigError && (
              <div className="mt-3">
                <Link
                  href="/about#configuration"
                  className="inline-flex items-center text-sm font-medium text-amber-900 underline decoration-amber-400 underline-offset-4 hover:decoration-amber-700"
                >
                  View API configuration instructions
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  if (!result) {
    return (
      <section className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white/60 px-6 py-12 text-center">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-slate-500">
          <Sparkles className="h-5 w-5" aria-hidden="true" />
        </div>
        <h2 className="mt-3.5 text-sm font-semibold text-slate-800">
          Ready for your research interest
        </h2>
        <p className="mt-1 max-w-md text-sm text-slate-500">
          Enter a short description of what you want to build or investigate
          above, then select{" "}
          <span className="font-medium text-slate-700">
            Generate Recommendations
          </span>
          .
        </p>
      </section>
    );
  }

  return (
    <section className="space-y-4" aria-live="polite">
      <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h2 className="text-base font-semibold tracking-tight text-slate-900">
            Recommended Research Topics
          </h2>
          {submittedInterest && (
            <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-500">
              Based on: &ldquo;{submittedInterest}&rdquo;
            </p>
          )}
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {result.predicted_domain && (
            <Badge variant="indigo">
              <Compass className="h-3 w-3" aria-hidden="true" />
              Predicted domain: {result.predicted_domain}
            </Badge>
          )}
          <Badge variant="neutral">
            {result.recommendations.length}{" "}
            {result.recommendations.length === 1 ? "topic" : "topics"}
          </Badge>
        </div>
      </div>

      <div className="grid gap-4">
        {result.recommendations.map((recommendation, index) => (
          <RecommendationCard
            key={`${recommendation.title}-${index}`}
            recommendation={recommendation}
            rank={index + 1}
          />
        ))}
      </div>
    </section>
  );
}
