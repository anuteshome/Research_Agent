import { Info, Tag } from "lucide-react";
import type { ResearchTopicRecommendation } from "@/types/recommendation";
import { Badge } from "@/components/ui/Badge";

interface RecommendationCardProps {
  recommendation: ResearchTopicRecommendation;
  rank: number;
}

function formatSimilarityScore(score: number): {
  percent: number;
  label: string;
} {
  // Handle both 0–1 cosine similarity values and already-scaled percentages gracefully.
  const normalized = score > 1 && score <= 100 ? score / 100 : score;
  const clamped = Math.max(0, Math.min(1, normalized));
  const percent = Math.round(clamped * 100);
  const label = score > 1 && score <= 100 ? `${percent}%` : score.toFixed(2);
  return { percent, label };
}

export function RecommendationCard({
  recommendation,
  rank,
}: RecommendationCardProps) {
  const { percent, label } = formatSimilarityScore(
    recommendation.similarity_score
  );

  return (
    <article className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-colors hover:border-indigo-200 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 flex-1 items-start gap-3">
          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-xs font-semibold text-indigo-700">
            {rank}
          </span>
          <h3 className="text-base font-semibold leading-6 tracking-tight text-slate-900">
            {recommendation.title}
          </h3>
        </div>

        <div className="flex shrink-0 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1">
          <span className="text-[11px] font-medium text-slate-500">
            Similarity
          </span>
          <span className="font-mono text-xs font-semibold text-indigo-700">
            {label}
          </span>
        </div>
      </div>

      <p className="mt-3 text-sm leading-6 text-slate-600">
        {recommendation.description}
      </p>

      {recommendation.explanation && (
        <div className="mt-4 flex items-start gap-2 rounded-lg border border-indigo-100 bg-indigo-50/50 px-3.5 py-2.5 text-xs leading-5 text-slate-700">
          <Info
            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-indigo-600"
            aria-hidden="true"
          />
          <p>{recommendation.explanation}</p>
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-4">
        <Badge variant="indigo">
          <Tag className="h-3 w-3" aria-hidden="true" />
          {recommendation.domain}
        </Badge>

        <div className="flex w-full max-w-[180px] items-center gap-2.5">
          <div
            className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100"
            aria-label={`Similarity score ${percent} percent`}
          >
            <div
              className="h-full rounded-full bg-indigo-500 transition-all duration-300"
              style={{ width: `${percent}%` }}
            />
          </div>
          <span className="w-9 text-right font-mono text-[11px] font-medium text-slate-500">
            {percent}%
          </span>
        </div>
      </div>
    </article>
  );
}
