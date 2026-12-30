import { getAgentById } from "@/lib/agents";
import { ComingSoonWorkspace } from "@/components/agents/ComingSoonWorkspace";

const agent = getAgentById("literature-discovery")!;

export default function LiteratureDiscoveryPage() {
  return (
    <ComingSoonWorkspace
      agent={agent}
      integrationNote="The service stub discoverLiterature() is prepared in src/services/ai-agent.service.ts with the LiteratureDiscoveryRequest TypeScript interface."
      expectedRequestExample={`{
  "research_topic": "Crop disease detection using deep learning",
  "max_results": 10
}`}
    />
  );
}
