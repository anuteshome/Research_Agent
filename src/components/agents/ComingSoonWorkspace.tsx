import Link from "next/link";
import { ArrowLeft, ArrowRight, Clock, Server } from "lucide-react";
import type { AIAgent } from "@/types/agent";
import { Badge } from "@/components/ui/Badge";
import { AgentIcon } from "@/components/agents/AgentIcon";
import { AgentSelector } from "@/components/agents/AgentSelector";

interface ComingSoonWorkspaceProps {
  agent: AIAgent;
  expectedRequestExample: string;
  integrationNote: string;
}

export function ComingSoonWorkspace({
  agent,
  expectedRequestExample,
  integrationNote,
}: ComingSoonWorkspaceProps) {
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

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600">
              <AgentIcon icon={agent.icon} className="h-6 w-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-xl font-semibold tracking-tight text-slate-900">
                  {agent.name}
                </h2>
                <Badge variant="amber">
                  <Clock className="h-3 w-3" aria-hidden="true" />
                  Coming Soon
                </Badge>
              </div>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                {agent.longDescription}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-lg border border-amber-200/80 bg-amber-50/70 p-4">
          <p className="text-sm font-medium text-amber-900">
            Backend endpoint not yet connected
          </p>
          <p className="mt-1 text-sm leading-6 text-amber-800">
            This interface is ready for integration, and no simulated or fake AI
            responses are shown. Once the Python FastAPI endpoint is deployed,
            connect it in{" "}
            <code className="rounded bg-amber-100/80 px-1.5 py-0.5 font-mono text-xs text-amber-950">
              src/services/ai-agent.service.ts
            </code>
            .
          </p>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="rounded-lg border border-slate-200 bg-slate-50/60 p-5">
            <h3 className="text-sm font-semibold text-slate-900">
              Planned Capabilities
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              {agent.capabilities.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50/60 p-5">
            <div className="flex items-center gap-2">
              <Server className="h-4 w-4 text-slate-500" aria-hidden="true" />
              <h3 className="text-sm font-semibold text-slate-900">
                Prepared Integration Slot
              </h3>
            </div>
            <p className="mt-2 text-xs leading-5 text-slate-600">
              {integrationNote}
            </p>
            <div className="mt-3">
              <p className="mb-1.5 font-mono text-[11px] font-medium text-slate-500">
                Planned endpoint: {agent.endpoint}
              </p>
              <pre className="overflow-x-auto rounded-lg border border-slate-200 bg-white p-3 font-mono text-xs leading-5 text-slate-700">
                {expectedRequestExample}
              </pre>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
          <p className="text-sm text-slate-600">
            Want to try the currently active agent?
          </p>
          <Link
            href="/agents/research-topic"
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-xs transition-colors hover:bg-indigo-700"
          >
            Open Research Topic Agent
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
