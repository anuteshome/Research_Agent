import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import type { AIAgent } from "@/types/agent";
import { Badge } from "@/components/ui/Badge";
import { AgentIcon } from "@/components/agents/AgentIcon";

interface AgentCardProps {
  agent: AIAgent;
  showCapabilities?: boolean;
}

export function AgentCard({ agent, showCapabilities = false }: AgentCardProps) {
  const isAvailable = agent.status === "available";

  return (
    <article
      className={`group flex h-full flex-col rounded-xl border bg-white p-6 shadow-xs transition-all duration-150 ${
        isAvailable
          ? "border-slate-200 hover:border-indigo-300 hover:shadow-sm"
          : "border-slate-200/80 bg-white/80 hover:border-slate-300"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border ${
            isAvailable
              ? "border-indigo-100 bg-indigo-50 text-indigo-600"
              : "border-slate-200 bg-slate-50 text-slate-500"
          }`}
        >
          <AgentIcon icon={agent.icon} className="h-5 w-5" />
        </div>

        {isAvailable ? (
          <Badge variant="emerald">Available</Badge>
        ) : (
          <Badge variant="neutral">
            <Clock className="h-3 w-3" aria-hidden="true" />
            Coming Soon
          </Badge>
        )}
      </div>

      <h3 className="mt-4 text-base font-semibold tracking-tight text-slate-900">
        {agent.name}
      </h3>

      <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">
        {agent.description}
      </p>

      {showCapabilities && (
        <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-4 text-xs text-slate-600">
          {agent.capabilities.map((capability) => (
            <li key={capability} className="flex items-start gap-2">
              <span
                className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                  isAvailable ? "bg-indigo-500" : "bg-slate-300"
                }`}
                aria-hidden="true"
              />
              <span>{capability}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
        <span className="font-mono text-[11px] text-slate-400">
          {agent.endpoint}
        </span>

        <Link
          href={agent.href}
          className={`inline-flex items-center gap-1.5 text-sm font-medium transition-colors ${
            isAvailable
              ? "text-indigo-600 hover:text-indigo-700"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <span>{isAvailable ? "Open Agent" : "View Details"}</span>
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}
