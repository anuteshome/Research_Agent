import { AI_AGENTS } from "@/lib/agents";
import { AgentCard } from "@/components/agents/AgentCard";

export default function AgentsPage() {
  return (
    <div className="space-y-6">
      <div className="max-w-2xl">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          AI Agents
        </h2>
        <p className="mt-1.5 text-sm leading-6 text-slate-600">
          Browse the specialized research assistants built for URTMS. The
          Research Topic Recommendation Agent is ready to connect to your
          FastAPI endpoint; additional agents will activate as their Python
          backends come online.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {AI_AGENTS.map((agent) => (
          <AgentCard key={agent.id} agent={agent} showCapabilities />
        ))}
      </div>
    </div>
  );
}
