import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { AI_AGENTS } from "@/lib/agents";
import { AgentCard } from "@/components/agents/AgentCard";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Welcome hero */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200/80 bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            University Research &amp; Thesis Management System
          </p>

          <h2 className="mt-4 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            Welcome to URTMS AI Research Assistant
          </h2>

          <p className="mt-2.5 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
            Explore research ideas, analyze proposals, and discover academic
            resources with AI.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="/agents/research-topic"
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white shadow-xs transition-colors hover:bg-indigo-700"
            >
              Launch Topic Recommender
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900"
            >
              API Setup Guide
            </Link>
          </div>
        </div>
      </section>

      {/* AI Agents section */}
      <section aria-labelledby="agents-heading" className="space-y-4">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="agents-heading"
              className="text-lg font-semibold tracking-tight text-slate-900"
            >
              AI Research Agents
            </h2>
            <p className="mt-0.5 text-sm text-slate-500">
              Select an agent to interact with your Python backend services.
            </p>
          </div>

          <Link
            href="/agents"
            className="text-sm font-medium text-indigo-600 transition-colors hover:text-indigo-700"
          >
            View all agents
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {AI_AGENTS.map((agent) => (
            <AgentCard key={agent.id} agent={agent} />
          ))}
        </div>
      </section>

      {/* Quick workflow note */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <h3 className="text-sm font-semibold text-slate-900">How it works</h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <div className="flex items-start gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-xs font-semibold text-indigo-700">
              1
            </span>
            <p className="text-xs leading-5 text-slate-600">
              <strong className="font-semibold text-slate-900">
                Choose an agent:
              </strong>{" "}
              Start with the Research Topic Recommendation Agent.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-xs font-semibold text-indigo-700">
              2
            </span>
            <p className="text-xs leading-5 text-slate-600">
              <strong className="font-semibold text-slate-900">
                Enter your interests:
              </strong>{" "}
              Your request is sent directly to your FastAPI Python backend.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-xs font-semibold text-indigo-700">
              3
            </span>
            <p className="text-xs leading-5 text-slate-600">
              <strong className="font-semibold text-slate-900">
                Review results:
              </strong>{" "}
              Compare ranked topics, predicted domains, and similarity scores.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
