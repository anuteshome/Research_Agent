# URTMS AI Research Assistant

A standalone web frontend that allows students to interact with the Python AI agents developed for the **University Research and Thesis Management System (URTMS)** without opening Google Colab.

## 1. What the application does

- Provides a clean, responsive dashboard introducing three specialized URTMS AI agents.
- Delivers a working workspace for the **Research Topic Recommendation Agent**, sending student research interests to your FastAPI backend and rendering ranked topic recommendations, predicted domains, similarity scores, and optional explanations.
- Prepares clean, clearly labeled *Coming Soon* workspaces and service stubs for the **Research Proposal Analysis Agent** and **Literature Discovery Agent** (no fabricated AI responses).
- Stores past real recommendation queries locally in the browser under **Chat History** so students can review or reuse them.
- Handles missing API configuration, network failures, timeouts, empty responses, and invalid JSON gracefully without crashing.

## 2. Technologies used

- [Next.js](https://nextjs.org/) (App Router)
- TypeScript
- Tailwind CSS
- Lucide React icons
- React components and hooks

## 3. Install dependencies

From the project folder on Windows 11 (PowerShell or Command Prompt):

```powershell
pnpm install
```

*(If PowerShell blocks `pnpm.ps1`, run `pnpm.cmd install` or use `npm.cmd install` instead.)*

## 4. Start the development server

```powershell
pnpm dev
```

*(Or `pnpm.cmd dev` / `npm.cmd run dev`.)*

Open [http://localhost:3000](http://localhost:3000) in your browser. The app runs cleanly even if the Google Colab API is offline.

To build and verify for production:

```powershell
pnpm build
pnpm start
```

## 5. Configure the AI API URL

1. Copy `.env.example` to `.env.local`:

   ```powershell
   Copy-Item .env.example .env.local
   ```

2. Set `NEXT_PUBLIC_AI_API_URL` to the base URL of your running FastAPI server (without a trailing slash):

   ```env
   NEXT_PUBLIC_AI_API_URL=https://your-public-tunnel-url.example.com
   ```

3. Restart the Next.js development server so the new environment variable is loaded.

> **Important:** Make sure CORS is enabled in your FastAPI app (for example, allowing `http://localhost:3000` during local development) so browser requests succeed.

If `NEXT_PUBLIC_AI_API_URL` is not configured, the UI displays a clear setup notice instead of throwing an unhandled error or showing fake data.

## 6. How the frontend communicates with the Python agent

All API calls are isolated in `src/services/ai-agent.service.ts`.

For the **Research Topic Recommendation Agent**, the frontend sends:

```http
POST {NEXT_PUBLIC_AI_API_URL}/recommend
Content-Type: application/json
```

Request body:

```json
{
  "student_interest": "I am interested in developing a machine learning system that detects crop diseases using images.",
  "top_n": 5
}
```

Expected response body:

```json
{
  "predicted_domain": "AI & Machine Learning",
  "recommendations": [
    {
      "title": "Example research topic",
      "description": "Example description",
      "domain": "Artificial Intelligence",
      "similarity_score": 0.89
    }
  ]
}
```

An optional `explanation` string field on each recommendation is automatically displayed if your backend includes it.

If your FastAPI response keys differ slightly, update `parseRecommendationResponse()` in `src/services/ai-agent.service.ts` and the interfaces in `src/types/recommendation.ts`.

## 7. How to connect additional agents later

1. **Expose the new FastAPI endpoint** in your Python backend (for example `POST /analyze-proposal` or `POST /discover-literature`).
2. **Add response types** in `src/types/recommendation.ts` (or a new file in `src/types/`).
3. **Implement the API function** in `src/services/ai-agent.service.ts` by replacing the stub in `analyzeProposal()` or `discoverLiterature()`.
4. **Update agent status** from `"coming-soon"` to `"available"` in `src/lib/agents.ts`.
5. **Replace `ComingSoonWorkspace`** in `src/app/agents/proposal-analysis/page.tsx` or `src/app/agents/literature-discovery/page.tsx` with the interactive client workspace for that agent.

## Project structure

```text
src/
  app/
    page.tsx                          # Main dashboard
    agents/
      page.tsx                        # AI agents directory
      research-topic/page.tsx         # Research Topic Recommendation workspace
      proposal-analysis/page.tsx      # Proposal Analysis (coming soon)
      literature-discovery/page.tsx   # Literature Discovery (coming soon)
    history/page.tsx                  # Local browser history
    about/page.tsx                    # Architecture & API configuration guide
    layout.tsx
    globals.css
  components/
    layout/                           # Sidebar, Header, AppShell
    agents/                           # AgentCard, AgentIcon, AgentSelector, ComingSoonWorkspace
    research-topic/                   # InterestForm, RecommendationCard, RecommendationResults, ResearchTopicWorkspace
    ui/                               # Badge, ApiStatusPill
  hooks/
    useChatHistory.ts
  lib/
    agents.ts
  services/
    ai-agent.service.ts
  types/
    agent.ts
    recommendation.ts
```
# Research_Agent
