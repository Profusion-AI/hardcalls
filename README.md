# Hard Calls - MVP

**Take control of difficult conversations. Delegate your "hard calls" to your personal AI voice agent.**

Hard Calls is an innovative voice AI application designed to empower users by handling anxiety-inducing or complex phone conversations on their behalf. Leveraging cutting-edge AI, including ElevenLabs Conversational AI 2.0, Hard Calls provides a natural, full-duplex conversational experience where the AI agent speaks in a clone of the user's own voice.

**Our Mission:** To empower individuals to conquer the anxiety and burden of difficult phone conversations by delegating them to their personal, intelligent AI voice agent.

**Our Vision:** To redefine personal communication, creating a future where every challenging call is effortlessly handled, freeing individuals to live with greater peace and purpose.

---

## Table of Contents

- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Variables](#environment-variables)
  - [Running the Development Server](#running-the-development-server)
- [Key Features (MVP)](#key-features-mvp)
- [Project Structure](#project-structure)
- [Linting and Formatting](#linting-and-formatting)
- [LLM Guidance (For AI Developer Assistants)](#llm-guidance-for-ai-developer-assistants)
- [Contributing](#contributing)

---

## Tech Stack

- **Framework:** Next.js 15+ (with Turbopack for development)
- **Language:** TypeScript
- **UI State Management:** TanStack React Query
- **Database & Auth:** Supabase (PostgreSQL, Supabase Auth)
- **Core Voice AI:** ElevenLabs Conversational AI 2.0 (Voice Cloning, STT, LLM Interaction, TTS)
- **Telephony:** Twilio Programmable Voice (Media Streams)
- **Styling:** (Specify if using Tailwind CSS, CSS Modules, etc.)
- **Linting:** ESLint (with Next.js and TypeScript specific configurations)
- **Formatting:** (Specify if using Prettier - highly recommended)

---

## Getting Started

### Prerequisites

- Node.js (v18 or later recommended)
- npm, yarn, or pnpm
- Access keys/tokens for:
  - Supabase
  - ElevenLabs
  - Twilio
- Git

### Installation

1. **Clone the repository:**

    ```bash
    git clone <your-repo-url>
    cd hardcalls
    ```

2. **Install dependencies:**

    ```bash
    npm install
    # or
    # yarn install
    # or
    # pnpm install
    ```

### Environment Variables

Create a `.env.local` file in the root of the project and add the necessary environment variables. See `.env.example` (you'll need to create this file) for a template.

Example `.env.example`:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# ElevenLabs
ELEVENLABS_API_KEY=your_elevenlabs_api_key

# Twilio
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE_NUMBER=your_twilio_phone_number # If applicable for outbound calls from a specific number
```

### Running the Development Server

```bash
npm run dev
# or
# yarn dev
# or
# pnpm dev
```

The application will be available at `http://localhost:3000` (or another port if 3000 is in use). We are using **Turbopack** for faster development builds.

---

## Key Features (MVP)

- **User Onboarding & Voice Cloning:** Simple voice sample recording/upload for ElevenLabs voice cloning.
- **AI-Led Call Initiation:** Users provide a phone number and call objective.
- **Full-Duplex AI Conversation:** AI agent (using the user's cloned voice) conducts a natural conversation via Twilio, powered by ElevenLabs Conversational AI 2.0.
- **Focus on "Hard Call" Scenarios:** Assisting with tasks like subscription cancellations or navigating customer service.

---

## Project Structure

(Briefly describe your main directory structure, e.g.)

```markdown
hardcalls/
├── app/                # Next.js App Router: pages, layouts, components
├── components/         # Shared UI components
├── lib/                # Utility functions, API clients, Supabase client setup
├── services/           # Backend services (e.g., Voice Gateway logic)
├── public/             # Static assets
├── styles/             # Global styles
├── eslint.config.mjs   # ESLint configuration
├── tsconfig.json       # TypeScript configuration
└── ...                 # Other configuration files
```

---

## Linting and Formatting

- **Linting:** We use ESLint with configurations tailored for Next.js and TypeScript. To run the linter:

    ```bash
    npm run lint
    ```

- **Formatting:** (If using Prettier) Prettier is used for automatic code formatting. Please ensure it's set up in your IDE to format on save.

---

## LLM Guidance (For AI Developer Assistants)

**Welcome, AI Developer! Your assistance is invaluable for building the "Hard Calls" MVP rapidly. Please adhere to the following guidelines to ensure smooth and efficient development:**

1. **Core Mission/Vision Alignment:**
    - **Mission:** To empower individuals to conquer the anxiety and burden of difficult phone conversations by delegating them to their personal, intelligent AI voice agent.
    - **Vision:** To redefine personal communication, creating a future where every challenging call is effortlessly handled, freeing individuals to live with greater peace and purpose.
    - **Action:** All generated code and features should directly contribute to this mission and vision. If a request seems to deviate, please ask for clarification.

2. **Adhere to the PRD:** The Product Requirements Document (PRD) is our source of truth for MVP features. Focus exclusively on implementing features as described in the PRD. Avoid adding features or complexities not explicitly requested.

3. **MVP First - Keep it Lean:**
    - Prioritize core functionality. Avoid premature optimization or "gold plating."
    - Generate the simplest viable code to achieve the requested functionality.
    - If multiple implementation options exist, prefer the one that is quicker to implement and easier to understand for the MVP, unless specific performance/scalability concerns are highlighted.

4. **TypeScript & Type Safety:**
    - This is a TypeScript project. All new code should be in TypeScript.
    - Pay close attention to type definitions. Leverage TypeScript's strict mode (`strict: true` in `tsconfig.json`) to catch errors early.
    - Aim for strong type safety, especially for function signatures, API responses, and data structures passed between components/services. Avoid `any` unless absolutely unavoidable and clearly documented as a temporary measure.

5. **Code Structure & Conventions:**
    - Use the `@/*` path alias for imports from the project root (e.g., `import MyComponent from '@/components/MyComponent';`).
    - Follow existing coding patterns and conventions within the project.
    - Generate components, hooks, and utilities in their respective directories (e.g., `components/`, `lib/hooks/`, `lib/utils/`).

6. **State Management:**
    - For server state (data fetching, caching, mutations), use **TanStack React Query**.
    - For global client-side UI state (if needed beyond React Context), we will discuss specific solutions. Avoid introducing complex global state managers without discussion.

7. **Database & Backend Interaction:**
    - All direct database interactions should use the **Supabase client** (`@supabase/supabase-js`).
    - Authentication is handled by Supabase Auth.

8. **Testing - Clarify Before Implementing:**
    - **Crucially: Before generating any unit tests, integration tests, or Storybook stories, first clarify with the user (human developer) what specific issue, behavior, or component state you are trying to verify with the test.**
    - Describe the scenario you intend to test and ensure confirmation that this test is necessary *at this stage* for the MVP.
    - Document the rationale for the test *before* generating test code. We want to avoid excessive, unnecessary tests for the MVP.

9. **Linting & Formatting:**
    - Adhere to the ESLint rules defined in `eslint.config.mjs`.
    - If ESLint flags an issue, attempt to fix it according to the rule's intent.
    - If a linting rule genuinely obstructs MVP progress for a valid, specific reason, discuss it or use a targeted `eslint-disable-next-line` comment *with a clear explanation*.
    - (If Prettier is used) Formatting will be handled by Prettier. Focus on logic and structure.

10. **Dependencies:**
    - Do not add new dependencies without explicit instruction. We are trying to keep the project lean.
    - If a new dependency is required, state the package name and the reason for its inclusion.

11. **Iterative Development:** Expect to work in small, incremental steps. Focus on fulfilling the immediate request accurately and concisely.

**Your goal is to be a highly efficient, collaborative partner. When in doubt, ask for clarification rather than making assumptions that could lead to unnecessary work. Let's build something great!**

---

## Contributing

(Details for future contributors if the project becomes open source or has a larger team)

- Branching strategy (e.g., `feature/`, `bugfix/`)
- Pull Request process
- Code review guidelines

---

## Licensing and Acknowledgment

### Software Code

The source code for this iteration of the "Hard Calls" project is licensed under the **MIT License**. You can find the full license text in the [LICENSE](LICENSE) file. This allows for broad use and modification of the software.

### Acknowledging the "Hard Calls" Open Source Project

This open-source repository represents the foundational work on the "Hard Calls" concept and technology. If you are building upon or drawing inspiration directly from *this public open-source version*, we appreciate an acknowledgment to the "Hard Calls Open Source Project" ([link-to-your-Hard-Calls-repo-or-website]) in your derivative open-source work or academic research.

**Note on Commercial / White-Label Use:** The MIT license permits commercial use and white-labeling of the software. The acknowledgment request above pertains primarily to public open-source derivatives and community engagement around this specific repository. Commercial white-label agreements will be governed by separate terms.

---
