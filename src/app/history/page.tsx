"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Compass,
  History,
  Trash2,
} from "lucide-react";
import { useChatHistory } from "@/hooks/useChatHistory";
import type { RecommendationResponse } from "@/types/recommendation";
import { Badge } from "@/components/ui/Badge";

function isRecommendationResponse(
  value: unknown
): value is RecommendationResponse {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const candidate = value as Record<string, unknown>;
  return Array.isArray(candidate.recommendations);
}

function formatDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) {
    return iso;
  }
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

export default function HistoryPage() {
  const { entries, isLoaded, removeEntry, clearHistory } = useChatHistory();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
            Chat History
          </h2>
          <p className="mt-1.5 text-sm leading-6 text-slate-600">
            Previous AI agent requests stored locally in this browser. Clearing
            browser data or removing items below permanently deletes them.
          </p>
        </div>

        {isLoaded && entries.length > 0 && (
          <button
            type="button"
            onClick={() => {
              setExpandedId(null);
              clearHistory();
            }}
            className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-600 transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            Clear all history
          </button>
        )}
      </div>

      {!isLoaded ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
          Loading saved history...
        </div>
      ) : entries.length === 0 ? (
        <section className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white/70 px-6 py-16 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
            <History className="h-5 w-5" aria-hidden="true" />
          </div>
          <h3 className="mt-4 text-base font-semibold text-slate-900">
            No history yet
          </h3>
          <p className="mt-1.5 max-w-md text-sm leading-6 text-slate-500">
            When you receive real recommendations from the Research Topic
            Recommendation Agent, your queries and results will appear here for
            quick reference.
          </p>
          <Link
            href="/agents/research-topic"
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white shadow-xs transition-colors hover:bg-indigo-700"
          >
            Open Topic Recommender
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </section>
      ) : (
        <div className="space-y-3">
          {entries.map((entry) => {
            const isExpanded = expandedId === entry.id;
            const recResponse = isRecommendationResponse(entry.response)
              ? entry.response
              : null;

            return (
              <article
                key={entry.id}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs"
              >
                <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="indigo">{entry.agentName}</Badge>
                      {recResponse?.predicted_domain && (
                        <Badge variant="neutral">
                          <Compass className="h-3 w-3" aria-hidden="true" />
                          {recResponse.predicted_domain}
                        </Badge>
                      )}
                      <span className="text-xs text-slate-400">
                        {formatDate(entry.createdAt)}
                      </span>
                    </div>

                    <p className="mt-2.5 text-sm font-medium leading-6 text-slate-900">
                      {entry.query}
                    </p>

                    {recResponse && (
                      <p className="mt-1 text-xs text-slate-500">
                        {recResponse.recommendations.length}{" "}
                        {recResponse.recommendations.length === 1
                          ? "recommendation"
                          : "recommendations"}{" "}
                        returned
                      </p>
                    )}
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    <Link
                      href={`/agents/research-topic?interest=${encodeURIComponent(entry.query)}`}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
                    >
                      Reuse prompt
                    </Link>

                    {recResponse && (
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedId(isExpanded ? null : entry.id)
                        }
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
                      >
                        {isExpanded ? (
                          <>
                            Hide
                            <ChevronUp className="h-3.5 w-3.5" />
                          </>
                        ) : (
                          <>
                            View results
                            <ChevronDown className="h-3.5 w-3.5" />
                          </>
                        )}
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => removeEntry(entry.id)}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-400 transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
                      aria-label="Delete history entry"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {isExpanded && recResponse && (
                  <div className="border-t border-slate-100 bg-slate-50/70 p-5">
                    <ul className="space-y-3">
                      {recResponse.recommendations.map((item, idx) => (
                        <li
                          key={`${entry.id}-${idx}`}
                          className="rounded-lg border border-slate-200 bg-white p-4"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <h4 className="text-sm font-semibold text-slate-900">
                              {idx + 1}. {item.title}
                            </h4>
                            <span className="rounded bg-indigo-50 px-2 py-0.5 font-mono text-[11px] font-medium text-indigo-700">
                              {item.similarity_score > 1 &&
                              item.similarity_score <= 100
                                ? `${Math.round(item.similarity_score)}%`
                                : item.similarity_score.toFixed(2)}
                            </span>
                          </div>
                          <p className="mt-1.5 text-xs leading-5 text-slate-600">
                            {item.description}
                          </p>
                          <div className="mt-2">
                            <Badge variant="neutral">{item.domain}</Badge>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
