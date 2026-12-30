# Project: URTMS AI Research Assistant

Act as a senior frontend developer and build a clean, modern, responsive web application that allows students to interact with AI agents developed for my University Research and Thesis Management System (URTMS).

## 1. Project background

I am developing an AI-Assisted University Research and Thesis Management System as my university final-year project.

I am independently developing AI agents using Python and Google Colab. I already have an initial Research Topic Recommendation Agent implemented in Colab using Sentence Transformers, cosine similarity and machine learning classification.

I want a separate frontend application where students can interact with these agents without having to open Google Colab.

IMPORTANT:
- This is a separate standalone application.
- Do not modify my existing URTMS project.
- Do not implement the complete university management system.
- Focus only on the AI agent interaction interface.
- The frontend must be easy to connect to Python AI agents running through FastAPI.

## 2. Technology stack

Use:

- Next.js with App Router
- TypeScript
- Tailwind CSS
- Lucide React icons
- React components and hooks

Use a clean and maintainable project structure.

Do not introduce unnecessary libraries or complicated architecture.

## 3. Main application design

Build a modern AI research assistant dashboard.

The application should have:

### Sidebar

Include:

- URTMS AI Assistant logo/name
- Dashboard
- AI Agents
- Chat History
- About

The sidebar should be responsive and collapsible on smaller screens.

### Main dashboard

Show a welcome section:

"Welcome to URTMS AI Research Assistant"

Subtitle:

"Explore research ideas, analyze proposals, and discover academic resources with AI."

Display three AI agent cards.

### Agent 1: Research Topic Recommendation Agent

Description:

"Discover relevant undergraduate research topics based on your academic interests."

Features:
- Accept student research interests.
- Send the interest to the Python AI agent.
- Display recommended research topics.
- Display topic title, description, research domain and similarity score.
- Show the predicted research domain if the API returns it.
- Display a clear loading state while waiting for the AI response.
- Display meaningful error messages if the request fails.

This is the first agent that I have already started implementing in Google Colab. Make this agent the primary working feature.

### Agent 2: Research Proposal Analysis Agent

Description:

"Analyze research proposals and receive feedback about structure, clarity, research objectives and methodology."

For now, build the interface and prepare the integration structure. Mark it as coming soon until its actual backend endpoint is available.

### Agent 3: Literature Discovery Agent

Description:

"Discover related academic research and explore relevant literature for your research topic."

For now, build the interface and prepare the integration structure. Mark it as coming soon until its actual backend endpoint is available.

Do not create fake AI responses for agents that are not implemented.

## 4. Research Topic Recommendation interface

When the student opens the first agent, display a dedicated workspace.

Include:

- Agent name and description.
- A large textarea for entering research interests.
- Example placeholder:

  "I am interested in developing a machine learning system that detects crop diseases using images."

- A button labelled "Generate Recommendations".
- A clear loading animation or spinner.
- A results section.

When recommendations are returned, display them in individual cards.

Each recommendation should show:

- Research topic title
- Description
- Research domain
- Similarity score
- An explanation if the backend provides one

Also display the predicted research domain if available.

Allow the student to submit another research interest.

## 5. Backend integration

The AI agent currently runs in Google Colab.

I will expose the Python agent through FastAPI and a temporary public tunnel during development.

Prepare the frontend to communicate with that API.

Use an environment variable:

NEXT_PUBLIC_AI_API_URL

Do not hardcode the Colab or tunnel URL.

For the first agent, prepare an API client that sends:

POST /recommend

Expected request:

{
  "student_interest": "Student's research interest",
  "top_n": 5
}

Expected response structure:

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

Treat this response as the proposed API contract. Keep the API integration in a separate service file so it can easily be adjusted to match the actual FastAPI response.

Handle:
- Loading states
- Network errors
- API unavailable errors
- Empty responses
- Invalid response data

Do not show fabricated recommendations when the API is unavailable.

If the API URL is missing, explain in the interface that the AI service has not been configured.

## 6. UI/UX requirements

The design should feel like a modern AI application.

Design inspiration:
- ChatGPT
- Perplexity
- Modern academic research dashboards

Visual requirements:

- Clean and minimal interface.
- Professional academic appearance.
- Light theme by default.
- Neutral background.
- Blue or indigo accent color.
- Good typography.
- Rounded cards.
- Subtle borders and shadows.
- Comfortable spacing.
- Responsive layout for desktop, tablet and mobile.
- Smooth but subtle transitions.

Avoid:
- Excessive gradients.
- Excessive animations.
- Unnecessary dashboard charts.
- Overcomplicated navigation.
- Fake statistics and fake activity data.

## 7. Suggested project structure

Organize the application approximately like this:

src/
  app/
    page.tsx
    agents/
      page.tsx
      research-topic/
        page.tsx
    history/
      page.tsx
    about/
      page.tsx
    layout.tsx
    globals.css

  components/
    layout/
      Sidebar.tsx
      Header.tsx
    agents/
      AgentCard.tsx
      AgentSelector.tsx
    research-topic/
      InterestForm.tsx
      RecommendationCard.tsx
      RecommendationResults.tsx
    ui/

  services/
    ai-agent.service.ts

  types/
    agent.ts
    recommendation.ts

Use reusable components and proper TypeScript interfaces.

## 8. Important implementation requirements

- Build a functional frontend, not just a static design.
- The research interest form must work.
- The frontend must make a real HTTP request when the API is configured.
- Keep API communication separate from UI components.
- Use environment variables for configuration.
- Add a .env.example file.
- Do not expose API secrets in frontend code.
- Do not use Gemini API or other LLM APIs directly in the frontend. My own Python agents will provide the AI functionality.
- Do not create fake AI functionality.
- Make sure the project runs without requiring the Colab API to be available.
- When the API is unavailable, show a useful connection error instead of crashing.

## 9. Documentation

Create a README.md explaining:

1. What the application does.
2. Technologies used.
3. How to install dependencies.
4. How to start the development server.
5. How to configure the AI API URL.
6. How the frontend communicates with the Python agent.
7. How to connect additional agents later.

## 10. Final expected result

I want a working standalone AI research assistant frontend.

A student should be able to:

1. Open the application.
2. Select Research Topic Recommendation Agent.
3. Enter their research interest.
4. Click Generate Recommendations.
5. Send the request to my Python agent running in Google Colab through FastAPI.
6. Receive and view actual recommendations.

Build the application with clean code and explain how to run it locally on Windows 11.

Start by inspecting the current workspace. If it is empty, create the project. If it contains an existing project, do not overwrite unrelated files. Implement the application and verify that it builds successfully.