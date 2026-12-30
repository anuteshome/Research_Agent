import { Suspense } from "react";
import { Loader2 } from "lucide-react";
import { ResearchTopicWorkspace } from "@/components/research-topic/ResearchTopicWorkspace";

function WorkspaceFallback() {
  return (
    <div className="flex items-center justify-center rounded-xl border border-slate-200 bg-white py-16">
      <Loader2
        className="h-6 w-6 animate-spin text-indigo-600"
        aria-hidden="true"
      />
    </div>
  );
}

export default function ResearchTopicPage() {
  return (
    <Suspense fallback={<WorkspaceFallback />}>
      <ResearchTopicWorkspace />
    </Suspense>
  );
}
