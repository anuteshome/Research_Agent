"use client";

import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { ApiStatusPill } from "@/components/ui/ApiStatusPill";

const ROUTE_TITLES: Record<string, string> = {
  "/": "Dashboard",
  "/agents": "AI Agents",
  "/agents/research-topic": "Research Topic Recommendation Agent",
  "/agents/proposal-analysis": "Research Proposal Analysis Agent",
  "/agents/literature-discovery": "Literature Discovery Agent",
  "/history": "Chat History",
  "/about": "About",
};

interface HeaderProps {
  onOpenMobileMenu: () => void;
}

export function Header({ onOpenMobileMenu }: HeaderProps) {
  const pathname = usePathname();
  const pageTitle = ROUTE_TITLES[pathname] ?? "URTMS AI Research Assistant";

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-slate-200 bg-white/90 px-4 backdrop-blur-sm sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 lg:hidden"
          aria-label="Open navigation menu"
        >
          <Menu className="h-4 w-4" />
        </button>

        <h1 className="truncate text-sm font-semibold text-slate-900 sm:text-base">
          {pageTitle}
        </h1>
      </div>

      <div className="flex shrink-0 items-center gap-2.5">
        <span className="hidden sm:inline-flex">
          <ApiStatusPill />
        </span>
        <span className="inline-flex sm:hidden">
          <ApiStatusPill compact />
        </span>
      </div>
    </header>
  );
}
