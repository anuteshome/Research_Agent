"use client";

import type { FormEvent } from "react";
import { Loader2, RotateCcw, Sparkles } from "lucide-react";

const TOP_N_OPTIONS = [3, 5, 8, 10];

interface InterestFormProps {
  interest: string;
  topN: number;
  isLoading: boolean;
  onInterestChange: (value: string) => void;
  onTopNChange: (value: number) => void;
  onSubmit: () => void;
  onReset: () => void;
  hasResults: boolean;
}

export function InterestForm({
  interest,
  topN,
  isLoading,
  onInterestChange,
  onTopNChange,
  onSubmit,
  onReset,
  hasResults,
}: InterestFormProps) {
  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!interest.trim() || isLoading) {
      return;
    }
    onSubmit();
  };

  return (
    <form
      onSubmit={handleFormSubmit}
      className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6"
    >
      <div className="flex flex-col gap-1">
        <label
          htmlFor="student-interest"
          className="text-sm font-semibold text-slate-900"
        >
          Describe your research interests
        </label>
        <p className="text-xs leading-5 text-slate-500">
          Include technologies, application areas, or problems you would like to
          explore in your undergraduate thesis.
        </p>
      </div>

      <textarea
        id="student-interest"
        name="student_interest"
        rows={5}
        value={interest}
        onChange={(event) => onInterestChange(event.target.value)}
        placeholder="I am interested in developing a machine learning system that detects crop diseases using images."
        disabled={isLoading}
        className="mt-3 w-full resize-y rounded-lg border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm leading-6 text-slate-900 placeholder:text-slate-400 transition-colors focus:border-indigo-400 focus:bg-white disabled:cursor-not-allowed disabled:opacity-70"
      />

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <label
              htmlFor="top-n-select"
              className="text-xs font-medium text-slate-600"
            >
              Topics to return
            </label>
            <select
              id="top-n-select"
              value={topN}
              onChange={(event) => onTopNChange(Number(event.target.value))}
              disabled={isLoading}
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {TOP_N_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <span className="text-xs text-slate-400">
            {interest.trim().length} characters
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {(hasResults || interest.trim().length > 0) && !isLoading && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              New Interest
            </button>
          )}

          <button
            type="submit"
            disabled={isLoading || interest.trim().length === 0}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white shadow-xs transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-indigo-400"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Generate Recommendations
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
