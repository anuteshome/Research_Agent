"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AI_AGENTS } from "@/lib/agents";
import { AgentIcon } from "@/components/agents/AgentIcon";

export function AgentSelector() {
  const pathname = usePathname();

  return (
    <div
      className="flex flex-wrap gap-2"
      role="navigation"
      aria-label="Switch AI agent"
    >
      {AI_AGENTS.map((agent) => {
        const active = pathname === agent.href;
        const isAvailable = agent.status === "available";
        return (
          <Link
            key={agent.id}
            href={agent.href}
            className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition-colors sm:text-sm ${
              active
                ? "border-indigo-200 bg-indigo-50 text-indigo-700"
                : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900"
            }`}
          >
            <AgentIcon
              icon={agent.icon}
              className={`h-4 w-4 ${active ? "text-indigo-600" : "text-slate-400"}`}
            />
            <span>{agent.shortName}</span>
            {!isAvailable && (
              <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-500">
                Soon
              </span>
            )}
          </Link>
        );
      })}
    </div>
  );
}
