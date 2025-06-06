# CLAUDE_CODE_GUIDE.md - Hard Calls Development Guide

**Last Updated**: June 4, 2025 2:30 PM
**Target Launch**: June 20, 2025 (Public Beta) 🎯

## 🎯 MVP Focus: Real-Time AI Call Delegation

**Core Value Proposition**: Hard Calls empowers users to delegate stressful or complex phone conversations to a personalized AI voice agent. The magic is in the AI handling a real, full-duplex phone call on the user's behalf, using their cloned voice.

## 🎉 Current Status

**Overall Status**: 🔴 INITIAL SETUP - Fresh repo, beginning development

### Key Service Endpoints (Anticipated/Actual)

- **Frontend App (Netlify)**: [Your Frontend URL, e.g., `https://dev.hardcalls.app`]
- **Voice Gateway Service (Fly.io/Render)**: [Your Voice Gateway URL, e.g., `wss://voice.dev.hardcalls.app`]
- **Supabase Backend**: [Your Supabase Project URL]

### What's Working / In Progress (Update as you go)

1. **⚪️ User Onboarding & Voice Cloning**: Not started. Need to build UI for voice sample upload and ElevenLabs integration.
2. **⚪️ AI Call Initiation**: Not started. Need UI and backend logic to trigger Twilio calls.
3. **⚪️ Real-Time AI Conversation (Voice Gateway)**:
    - Twilio Media Streams connection: Not started
    - ElevenLabs Conversational AI 2.0 WebSocket connection: Not started
    - Audio piping (Twilio <-> ElevenLabs): Not started
4. **⚪️ Authentication**: Supabase Auth integration pending setup.
5. **⚪️ Database**: Supabase (PostgreSQL) needs to be configured and schema created.
6. **⚪️ Deployment Scaffolding**: Vercel for frontend ready (Next.js), Voice Gateway deployment TBD.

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

### June 4, 2025 - Initial Repository Setup & Planning

#### Immediate Action Items (Next 48 Hours)

1. **🔴 Critical Path Setup**:
   - Set up Supabase project and get credentials
   - Create `.env.local` with all required environment variables
   - Install core dependencies: `@supabase/supabase-js`, `@supabase/auth-helpers-nextjs`
   - Create basic folder structure: `lib/`, `components/`, `services/`

2. **🟡 Authentication Foundation** (Day 1-2):
   - Implement Supabase client singleton in `lib/supabaseClient.ts`
   - Create auth context provider for React
   - Build login/signup components with email/password
   - Set up protected routes using Next.js middleware

3. **🟡 Voice Recording UI** (Day 2-3):
   - Create voice recording component using MediaRecorder API
   - Implement audio visualization during recording
   - Add playback functionality for recorded samples
   - Store recordings temporarily in browser before upload

#### Technical Decisions & Insights

1. **Architecture Simplifications**:
   - Use Next.js API routes for all backend logic initially (avoid separate backend service)
   - Leverage Vercel's edge functions for WebSocket connections if possible
   - Start with client-side audio recording (no server-side processing for MVP)

2. **Dependencies to Install**:
   ```bash
   npm install @supabase/supabase-js @supabase/ssr
   npm install --save-dev @types/dom-mediacapture-record
   ```

3. **Environment Variables Structure**:
   ```
   NEXT_PUBLIC_SUPABASE_URL=
   NEXT_PUBLIC_SUPABASE_ANON_KEY=
   SUPABASE_SERVICE_KEY=
   ELEVENLABS_API_KEY=
   TWILIO_ACCOUNT_SID=
   TWILIO_AUTH_TOKEN=
   TWILIO_PHONE_NUMBER=
   ```

#### Critical Path to MVP (16 days remaining)

**Week 1 (June 4-10)**: Foundation
- Days 1-2: Auth + Database setup
- Days 3-4: Voice recording/upload UI
- Days 5-7: ElevenLabs integration for voice cloning

**Week 2 (June 11-17)**: Core Functionality
- Days 8-10: Voice Gateway service setup
- Days 11-12: Twilio integration
- Days 13-14: ElevenLabs Conversational AI WebSocket integration

**Week 3 (June 18-20)**: Polish & Deploy
- Days 15-16: Testing, bug fixes, deployment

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

## 🗄️ Database Schema (Supabase/PostgreSQL)

### Core Tables for MVP

```sql
-- Users table (managed by Supabase Auth)
-- auth.users

-- User profiles (extended user data)
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  elevenlabs_voice_id TEXT,
  voice_sample_url TEXT,
  voice_clone_status TEXT DEFAULT 'pending' -- pending, processing, ready, failed
);

-- Calls table
CREATE TABLE calls (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id),
  created_at TIMESTAMP DEFAULT NOW(),
  phone_number TEXT NOT NULL,
  objective TEXT NOT NULL,
  status TEXT DEFAULT 'pending', -- pending, in_progress, completed, failed
  started_at TIMESTAMP,
  ended_at TIMESTAMP,
  duration_seconds INTEGER,
  twilio_call_sid TEXT,
  error_message TEXT
);

-- Call transcripts (optional for MVP, but useful)
CREATE TABLE call_transcripts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  call_id UUID REFERENCES calls(id),
  timestamp TIMESTAMP DEFAULT NOW(),
  speaker TEXT NOT NULL, -- 'agent' or 'callee'
  text TEXT NOT NULL
);
```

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

## 🚀 Key Optimizations for Rapid MVP Development

### Architectural Decisions to Accelerate Development

1. **Monorepo with Next.js API Routes First**:
   - Start with everything in the Next.js app (including WebSocket handling)
   - Extract Voice Gateway to separate service only if Vercel limitations require it
   - This reduces deployment complexity and speeds up iteration

2. **Use ElevenLabs' Built-in Features**:
   - Their Conversational AI 2.0 handles turn-taking, interruption, and natural flow
   - Don't build custom conversation state management
   - Focus only on the audio piping layer

3. **Simplified Voice Gateway Architecture**:
   ```typescript
   // Minimal Voice Gateway responsibilities:
   // 1. Accept Twilio Media Stream WebSocket
   // 2. Open WebSocket to ElevenLabs Conversational AI
   // 3. Pipe audio bidirectionally with format conversion
   // 4. Handle connection lifecycle and errors
   ```

4. **Testing Strategy**:
   - Use Twilio's Test Credentials for development
   - Create a simple "echo test" mode before ElevenLabs integration
   - Record sample conversations for replay testing

5. **State Management Simplification**:
   - Use React Query for all API calls (already installed)
   - Avoid complex state management libraries
   - Keep call state minimal: initiated, active, completed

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

## 🏢 Team Roles & Responsibilities

**CEO**: Kyle (you) - Strategic decisions, product vision, final approvals
**CTO**: Another LLM providing strategic technical advice and product direction
**Lead Developer**: Claude (me) - Primary programmer and developer, empowered to make technical decisions with Kyle's approval

## 🔊 Voice Gateway Architecture Update

### Critical Discovery: Native μ-law Support
ElevenLabs Conversational AI 2.0 WebSocket endpoint now supports **audio/x-mulaw @ 8000Hz** natively for Twilio integrations! This eliminates transcoding needs and makes our Voice Gateway a thin, efficient relay layer.

### Architecture Decision: Remix + Express
Moving from pure Next.js to Remix with Express adapter for better WebSocket handling and more flexible deployment options while maintaining modern React capabilities.
