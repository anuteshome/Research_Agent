"use client";

import Link from "next/link";
import { getAIApiDisplayHost } from "@/services/ai-agent.service";

interface ApiStatusPillProps {
  compact?: boolean;
}

export function ApiStatusPill({ compact = false }: ApiStatusPillProps) {
  const host = getAIApiDisplayHost();
  const isConfigured = Boolean(host);

  return (
    <Link
      href="/about#configuration"
      title={
        isConfigured
          ? `API base URL configured: ${host}`
          : "NEXT_PUBLIC_AI_API_URL is not set. Click for setup instructions."
      }
      className={`inline-flex items-center gap-2 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors ${
        isConfigured
          ? "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100/70"
          : "border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100/70"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 shrink-0 rounded-full ${
          isConfigured ? "bg-emerald-500" : "bg-amber-500"
        }`}
        aria-hidden="true"
      />
      <span className="truncate">
        {isConfigured
          ? compact
            ? "API Configured"
            : "AI API Configured"
          : compact
          ? "API Not Set"
          : "AI API Not Configured"}
      </span>
    </Link>
  );
}
