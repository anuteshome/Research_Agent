import { getAgentById } from "@/lib/agents";
import { ComingSoonWorkspace } from "@/components/agents/ComingSoonWorkspace";

const agent = getAgentById("proposal-analysis")!;

export default function ProposalAnalysisPage() {
  return (
    <ComingSoonWorkspace
      agent={agent}
      integrationNote="The service stub analyzeProposal() is prepared in src/services/ai-agent.service.ts with the ProposalAnalysisRequest TypeScript interface."
      expectedRequestExample={`{
  "proposal_text": "Draft undergraduate research proposal text..."
}`}
    />
  );
}
