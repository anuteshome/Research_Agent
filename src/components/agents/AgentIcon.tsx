import { BookOpen, FileSearch, Sparkles } from "lucide-react";
import type { AIAgent } from "@/types/agent";

interface AgentIconProps {
  icon: AIAgent["icon"];
  className?: string;
}

export function AgentIcon({ icon, className = "h-5 w-5" }: AgentIconProps) {
  switch (icon) {
    case "sparkles":
      return <Sparkles className={className} aria-hidden="true" />;
    case "file-search":
      return <FileSearch className={className} aria-hidden="true" />;
    case "book-open":
      return <BookOpen className={className} aria-hidden="true" />;
  }
}
