import { ArrowRight, Code2, Cpu, Layers, Server } from "lucide-react";
import { AI_AGENTS } from "@/lib/agents";
import {
  getAIApiDisplayHost,
  isAIApiConfigured,
} from "@/services/ai-agent.service";
import { Badge } from "@/components/ui/Badge";

const REQUEST_EXAMPLE = `{
  "student_interest": "I am interested in developing a machine learning system that detects crop diseases using images.",
  "top_n": 5
}`;

const RESPONSE_EXAMPLE = `{
  "predicted_domain": "AI & Machine Learning",
  "recommendations": [
    {
      "title": "Example research topic",
      "description": "Example description",
      "domain": "Artificial Intelligence",
      "similarity_score": 0.89
    }
  ]
}`;

export default function AboutPage() {
  const configured = isAIApiConfigured();
  const displayHost = getAIApiDisplayHost();

  return (
    <div className="space-y-6">
      {/* Overview */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <div className="max-w-3xl">
          <Badge variant="indigo">Final-Year Project Interface</Badge>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900">
            About URTMS AI Research Assistant
          </h2>
          <p className="mt-2.5 text-sm leading-6 text-slate-600">
            This standalone web application provides a clean academic interface
            for students to interact with the AI agents built for the University
            Research and Thesis Management System (URTMS) without needing to
            open Google Colab directly.
          </p>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            All AI logic lives independently in Python services exposed via
            FastAPI. This frontend performs no direct LLM calls and displays no
            fabricated recommendations when the backend is offline.
          </p>
        </div>
      </section>

      {/* Architecture */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex items-center gap-2">
          <Layers className="h-4 w-4 text-indigo-600" aria-hidden="true" />
          <h3 className="text-base font-semibold text-slate-900">
            System Architecture
          </h3>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:items-center">
          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
            <p className="text-xs font-semibold text-slate-900">
              Next.js Frontend
            </p>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Student workspace built with App Router, TypeScript, and Tailwind
              CSS.
            </p>
          </div>

          <ArrowRight
            className="mx-auto hidden h-4 w-4 text-slate-400 sm:block"
            aria-hidden="true"
          />

          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
            <p className="text-xs font-semibold text-slate-900">
              FastAPI + Public Tunnel
            </p>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Exposes JSON endpoints such as POST /recommend with CORS enabled.
            </p>
          </div>

          <ArrowRight
            className="mx-auto hidden h-4 w-4 text-slate-400 sm:block"
            aria-hidden="true"
          />

          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
            <p className="text-xs font-semibold text-slate-900">
              Google Colab Python Agents
            </p>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Sentence Transformers, cosine similarity, and ML classification.
            </p>
          </div>
        </div>
      </section>

      {/* Configuration */}
      <section
        id="configuration"
        className="scroll-mt-24 rounded-xl border border-slate-200 bg-white p-6 shadow-xs"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Server className="h-4 w-4 text-indigo-600" aria-hidden="true" />
            <h3 className="text-base font-semibold text-slate-900">
              Backend API Configuration
            </h3>
          </div>

          <Badge variant={configured ? "emerald" : "amber"}>
            {configured ? "Configured" : "Not Configured"}
          </Badge>
        </div>

        <p className="mt-3 text-sm leading-6 text-slate-600">
          The frontend reads the backend base URL from the{" "}
          <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-800">
            NEXT_PUBLIC_AI_API_URL
          </code>{" "}
          environment variable. No tunnel URLs or secrets are hardcoded in the
          source code.
        </p>

        <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-xs">
          <span className="font-medium text-slate-600">Current status: </span>
          {configured ? (
            <span className="font-mono text-emerald-700">{displayHost}</span>
          ) : (
            <span className="text-amber-800">
              Not set — create a{" "}
              <code className="font-mono font-semibold">.env.local</code> file
              in the project root and restart the server.
            </span>
          )}
        </div>

        <pre className="mt-4 overflow-x-auto rounded-lg border border-slate-200 bg-slate-950 p-4 font-mono text-xs leading-6 text-slate-100">
          {`# .env.local
NEXT_PUBLIC_AI_API_URL=https://your-tunnel-url.example.com`}
        </pre>
      </section>

      {/* API Contract */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex items-center gap-2">
          <Code2 className="h-4 w-4 text-indigo-600" aria-hidden="true" />
          <h3 className="text-base font-semibold text-slate-900">
            Proposed API Contract — Research Topic Agent
          </h3>
        </div>
        <p className="mt-2 text-sm text-slate-600">
          Defined in{" "}
          <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-800">
            src/services/ai-agent.service.ts
          </code>{" "}
          so it can be adjusted easily to match your FastAPI implementation.
        </p>

        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <div>
            <p className="mb-1.5 font-mono text-xs font-medium text-slate-500">
              Request — POST /recommend
            </p>
            <pre className="overflow-x-auto rounded-lg border border-slate-200 bg-slate-50 p-4 font-mono text-xs leading-5 text-slate-800">
              {REQUEST_EXAMPLE}
            </pre>
          </div>
          <div>
            <p className="mb-1.5 font-mono text-xs font-medium text-slate-500">
              Expected Response — 200 OK
            </p>
            <pre className="overflow-x-auto rounded-lg border border-slate-200 bg-slate-50 p-4 font-mono text-xs leading-5 text-slate-800">
              {RESPONSE_EXAMPLE}
            </pre>
          </div>
        </div>
      </section>

      {/* Agents summary */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex items-center gap-2">
          <Cpu className="h-4 w-4 text-indigo-600" aria-hidden="true" />
          <h3 className="text-base font-semibold text-slate-900">
            Agent Integration Status
          </h3>
        </div>

        <div className="mt-4 divide-y divide-slate-100 rounded-lg border border-slate-200">
          {AI_AGENTS.map((agent) => (
            <div
              key={agent.id}
              className="flex flex-col gap-2 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="text-sm font-medium text-slate-900">
                  {agent.name}
                </p>
                <p className="font-mono text-xs text-slate-500">
                  {agent.endpoint}
                </p>
              </div>
              <Badge
                variant={agent.status === "available" ? "emerald" : "neutral"}
              >
                {agent.status === "available" ? "Available" : "Coming Soon"}
              </Badge>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
