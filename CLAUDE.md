# CLAUDE_CODE_GUIDE.md - Hard Calls Development Guide

**Last Updated**: [Current Date & Time]
**Target Launch**: [Your Target Launch Date for Public Beta] 🎯

## 🎯 MVP Focus: Real-Time AI Call Delegation

**Core Value Proposition**: Hard Calls empowers users to delegate stressful or complex phone conversations to a personalized AI voice agent. The magic is in the AI handling a real, full-duplex phone call on the user's behalf, using their cloned voice.

## 🎉 Current Status

**Overall Status**: [e.g., 🟡 IN ACTIVE DEVELOPMENT / 🟢 CORE FEATURES INTEGRATED / ✅ DEPLOYED TO STAGING]

### Key Service Endpoints (Anticipated/Actual)

- **Frontend App (Netlify)**: [Your Frontend URL, e.g., `https://dev.hardcalls.app`]
- **Voice Gateway Service (Fly.io/Render)**: [Your Voice Gateway URL, e.g., `wss://voice.dev.hardcalls.app`]
- **Supabase Backend**: [Your Supabase Project URL]

### What's Working / In Progress (Update as you go)

1. **🟡 User Onboarding & Voice Cloning**: UI for voice sample upload; ElevenLabs cloning API integration in progress.
2. **🟡 AI Call Initiation**: UI for call details; backend logic to trigger Twilio in progress.
3. **🟡 Real-Time AI Conversation (Voice Gateway)**:
    - Twilio Media Streams connection: [Status]
    - ElevenLabs Conversational AI 2.0 WebSocket connection: [Status]
    - Audio piping (Twilio <-> ElevenLabs): [Status]
4. **🟢 Authentication**: Supabase Auth integration functional for user sign-up/login.
5. **⚪️ Database**: Supabase (PostgreSQL) for user data, voice IDs, call metadata (schema defined).
6. **⚪️ Deployment Scaffolding**: Vercel for frontend, Fly.io/Render for Voice Gateway (initial `fly.toml`/`render.yaml` drafted).

### MVP Decisions (Reaffirming from PRD)

- **Focus on Outbound Calls Only**: No inbound call handling for MVP.
- **User's Cloned Voice is Key**: Prioritize high-quality voice cloning and natural AI interaction.
- **ElevenLabs Conversational AI 2.0 as Core**: Leverage its turn-taking, RAG (if applicable), and TTS.
- **No Human-in-the-Loop for MVP**: AI handles the entire call based on user's initial objective.
- **Minimal Call Analytics**: Basic call logging (start/end time, objective) for MVP. No deep analysis.

## 💡 Key Principles (Guiding Claude Code)

- **Delegation Magic First**: The "wow" moment is the AI successfully handling a "hard call" naturally.
- **Lean & Fast**: Minimal infrastructure, maximum user value. Leverage SaaS where possible.
  - **Claude Code, help us identify the simplest path to functionality.**
- **Type Safety & Clarity**: TypeScript is our friend. Clear types help us (and you, Claude Code) build robust integrations.
- **Robust Error Handling (Pragmatic)**: Graceful degradation for critical call failures. Log errors clearly.
- **Ship Fast, Learn Fast**: Get to Public Beta, then iterate based on real user feedback.

## 🏗️ Target Architecture (MVP)

### Simplified Architecture

```mermaid
graph TD
    A[Browser UI (Next.js on Vercel)] -- User Input/Auth --> B(Supabase Auth & DB);
    A -- Initiate Call (Objective, Number) --> C{Next.js API Route};
    C -- Trigger Call --> D[Voice Gateway (Node.js on Fly.io/Render)];
    D -- Outbound Call via API --> E(Twilio API);
    E -- Media Streams (Callee Audio) --> D;
    D -- Callee Audio --> F(ElevenLabs Conversational AI 2..0);
    F -- AI Response (Cloned Voice) --> D;
    D -- AI Response Audio --> E;
    B -- User Data/Voice ID --> C;
    C -- User Data/Objective --> D;
```

### Technology Stack (Reaffirming from PRD)

- **Frontend**: Next.js 15+ (App Router, Turbopack)
- **Language**: TypeScript
- **Authentication & DB**: Supabase (Auth, PostgreSQL)
- **UI State Management**: TanStack React Query
- **Core Voice AI**: ElevenLabs Conversational AI 2.0
- **Telephony**: Twilio Programmable Voice (Media Streams, Outbound API)
- **Voice Gateway Service**: Node.js (Express or Fastify)
- **Deployment**:
  - Frontend: Vercel (or Netlify)
  - Voice Gateway: Fly.io or Render
- **Linting**: ESLint (using `eslint.config.mjs`)

## 📋 Recent Progress & Focus Areas

### [Current Date] - Focus: [e.g., Voice Gateway - Twilio Media Stream Ingestion]

#### Tasks for Claude Code

1. **[Specific Task 1]**: e.g., "Claude Code, scaffold a Node.js Express route in `services/voice-gateway/src/twilioHandler.ts` that accepts a WebSocket connection for Twilio Media Streams. Log incoming message types."
2. **[Specific Task 2]**: e.g., "Claude Code, using the Supabase client (`lib/supabaseClient.ts`), write a function to fetch a user's ElevenLabs voice ID based on their user ID."
3. **[Blocker/Issue]**: e.g., "Encountering type errors when trying to pipe the Twilio audio stream. See `[file:line]`."

#### Decisions Made

- [e.g., Decided to use `ws` library for the WebSocket server in Voice Gateway.]
- [e.g., Confirmed audio format from Twilio Media Streams is PCM µ-law at 8000Hz.]

#### What We Learned

- [e.g., ElevenLabs Conversational AI WebSocket expects audio in base64 encoded chunks.]
- [e.g., Managing environment variables securely for the Voice Gateway on Fly.io requires using `fly secrets set`.]

---

### [Previous Date] - Success: User Onboarding UI & Voice Sample Upload

#### Key Achievements

1. **✅ User Registration/Login**: Supabase Auth UI flows working.
2. **✅ Voice Sample Upload UI**: Component created in Next.js for audio recording/upload.
3. **✅ API Endpoint for Upload**: Next.js API route to receive audio and trigger (mocked) ElevenLabs cloning.

#### Claude Code Contributions

- Generated the initial Supabase client setup (`lib/supabaseClient.ts`).
- Scaffolded the React component for voice recording using `navigator.mediaDevices.getUserMedia`.
- Created the Next.js API route structure for handling the audio file upload.

---

## 💻 Development Commands

```bash
# Frontend (Next.js App - in root directory)
npm run dev        # Start Next.js dev server (with Turbopack)
npm run build      # Build Next.js app
npm run lint       # Run ESLint

# Voice Gateway Service (Navigate to its directory, e.g., services/voice-gateway/)
# Assuming it has its own package.json
# npm run dev        # Start Voice Gateway dev server
# npm run build      # Build Voice Gateway
# npm run lint       # Run ESLint for Voice Gateway

# Database (Supabase)
# - Use Supabase Studio (GUI) for schema changes during MVP
# - Or, npx supabase migration new <migration_name> (if using Supabase CLI for migrations)
```

## 🔑 Environment Variables (Consolidated)

Refer to `README.md` for the full list and `.env.example`. Key variables include:

- `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `ELEVENLABS_API_KEY`
- `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`
- (For Voice Gateway deployment) Any specific service URLs or ports.

## 📁 Key Files & Modules (Anticipated)

### Core Call Flow & AI Interaction

- **Voice Gateway Service (`services/voice-gateway/`):**
  - `src/index.ts` (or `main.ts`): Main service entry point, WebSocket server setup.
  - `src/twilioHandler.ts`: Logic for handling Twilio Media Streams.
  - `src/elevenlabsHandler.ts`: Logic for interacting with ElevenLabs Conversational AI 2.0.
  - `src/audioUtils.ts`: Utilities for audio format conversion, chunking if needed.
- **Frontend (`app/`):**
  - `app/call/initiate/page.tsx`: UI for initiating a call.
  - `lib/callService.ts` (or similar): Client-side logic to call backend API to start a call.
- **Backend API (Next.js API Routes `app/api/`):**
  - `app/api/call/start/route.ts`: Endpoint to receive call initiation requests and trigger the Voice Gateway.

### Supporting Systems

- `lib/supabaseClient.ts`: Supabase client instance.
- `lib/elevenlabsClient.ts` (if creating a dedicated client wrapper).
- `components/auth/`: Authentication related UI components.

## 🎯 Success Metrics (MVP)

- **User Experience**: "Wow, the AI handled that call for me, and it sounded like me!"
- **Call Completion**: AI successfully navigates the core objective of the call.
- **Audio Latency**: Minimal perceptible delay in AI responses during the call.
- **Reliability**: Voice Gateway maintains stable connections; graceful error handling.

## 🚦 Path to Launch (Sprint Plan - Adapt as Needed)

### Week 1: Core Plumbing & Voice

- **Day 1-2**: User Auth (Supabase), Voice Cloning UI & API (ElevenLabs).
  - **Claude Code**: Help scaffold Supabase auth components and API route for voice upload.
- **Day 3-4**: Voice Gateway: Basic WebSocket server, Twilio Outbound Call API.
  - **Claude Code**: Assist with basic Node.js WebSocket server setup.
- **Day 5**: Voice Gateway: Connect Twilio Media Streams (receive audio).
  - **Claude Code**: Help parse incoming Twilio Media Stream messages.

### Week 2: AI Integration & Polish

- **Day 6-7**: Voice Gateway: Connect to ElevenLabs Conversational AI, pipe audio.
  - **Claude Code**: Assist with WebSocket client logic for ElevenLabs.
- **Day 8**: Full E2E Test: Initiate call from UI -> Twilio -> Voice Gateway -> ElevenLabs -> Voice Gateway -> Twilio.
- **Day 9**: Basic UI for call initiation, error handling improvements.
  - **Claude Code**: Help create the call initiation form.
- **Day 10**: Deployment to staging (Vercel, Fly.io/Render), final testing.
- **Day 11-14**: Buffer, bug fixing, prep for Public Beta.

## ⚠️ Important Notes for Claude Code & Team

### What This IS (MVP)

- A focused demo of AI call delegation with user's cloned voice.
- Relies heavily on ElevenLabs Conversational AI 2.0 for the "magic."
- Prioritizes a functional end-to-end call flow.

### What This Is NOT (MVP)

- A feature-rich telephony platform.
- Storing call audio recordings (transcripts/metadata only via Supabase if implemented).
- Highly scalable for massive concurrent calls (focus on functionality first).

### Known Technical Challenges / Focus Areas

- **Real-time Audio Streaming Latency**: Critical to minimize this between Twilio <-> Voice Gateway <-> ElevenLabs.
  - **Claude Code**: When generating streaming logic, prioritize efficiency and low overhead.
- **WebSocket Stability & Error Handling**: Especially for the Voice Gateway.
- **Secure API Key Management**: For ElevenLabs, Twilio, Supabase (server-side).

## 🤝 Team Notes & Philosophy

**Current Focus**: Get a user to successfully initiate and have their AI agent complete a basic "hard call" using their cloned voice. This is the core loop.

**Philosophy**:

1. **PRD is King**: Refer to the main PRD for feature specifics. This doc is for dev execution.
2. **Simplify, then Add**: Build the simplest version that works, then iterate.
    - **Claude Code**: If a complex solution is proposed, ask if a simpler MVP alternative exists.
3. **Test Core Flow Continuously**: Once the E2E call path is testable, run it often.
4. **Log Clearly**: Especially in the Voice Gateway, good logs are crucial for debugging.

**Remember**: The "wow" is the AI handling the call. Everything else supports that moment. Let's make that happen!
