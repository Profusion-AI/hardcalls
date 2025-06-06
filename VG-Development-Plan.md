# Voice Gateway Development Plan

**Project**: Hard Calls Voice Gateway (VG)
**Lead Developer**: Claude
**CEO**: Kyle
**Last Updated**: January 2025

## 🎯 Objective

Build a lean, efficient Voice Gateway that serves as a relay between Twilio Media Streams and ElevenLabs Conversational AI 2.0, enabling AI-powered phone calls using cloned voices.

## 🏗️ Architecture Decision

- **Framework**: Remix with Express adapter (instead of pure Next.js)
- **Key Advantage**: Native μ-law support from ElevenLabs eliminates transcoding needs
- **Design Philosophy**: Thin relay layer with minimal processing overhead

## 📋 Development Phases

### Phase 1: Basic WebSocket Relay - ElevenLabs Mock/Echo
**Duration**: 1-2 days
**Goal**: Establish WebSocket connection management foundation

#### Tasks:
1. Initialize Remix project with Express adapter
2. Create `/ws/call` WebSocket endpoint
3. Build Mock ElevenLabs WebSocket server
4. Implement VG WebSocket client connection to mock
5. Test bidirectional message flow
6. Add basic error handling

### Phase 2: Basic WebSocket Relay - Twilio Mock/Client
**Duration**: 1 day
**Goal**: Handle incoming Twilio-like connections

#### Tasks:
1. Build Mock Twilio Media Stream client
2. Enhance VG WebSocket server to accept connections
3. Implement message logging and forwarding
4. Test connection lifecycle management

### Phase 3: Bridging the Two - Local Audio Relay
**Duration**: 1-2 days
**Goal**: Create full relay pipeline between mocks

#### Tasks:
1. Implement session management (Twilio socket ↔ ElevenLabs socket mapping)
2. Forward messages between mock clients
3. Handle connection teardown and cleanup
4. Test end-to-end message flow

### Phase 4: Real ElevenLabs Integration
**Duration**: 2-3 days
**Goal**: Connect to actual ElevenLabs Conversational AI

#### Tasks:
1. Configure ElevenLabs API credentials
2. Implement conversation_initiation_client_data
3. Handle user_audio_chunk formatting
4. Process audio_event responses
5. Test with real μ-law audio snippets
6. Implement interruption handling

### Phase 5: Real Twilio Integration
**Duration**: 2-3 days
**Goal**: Complete production-ready Voice Gateway

#### Tasks:
1. Deploy VG to public hosting (Fly.io/Render)
2. Configure SSL certificates
3. Set up Twilio phone number and TwiML
4. Test real phone calls
5. Implement production logging
6. Add monitoring and alerts

## 🧪 Testing Strategy

### Unit Tests
- WebSocket connection handling
- Message parsing and forwarding
- Session management
- Error scenarios

### Integration Tests
- Mock-to-mock communication
- ElevenLabs API integration
- Twilio Media Streams compatibility

### End-to-End Tests
- Complete call flow simulation
- Audio quality verification
- Latency measurements
- Interruption handling

## 📁 Project Structure

```
hardcalls/
├── app/                    # Remix application
│   ├── routes/
│   │   └── ws.call.tsx    # WebSocket endpoint
│   └── ...
├── services/
│   └── voice-gateway/
│       ├── src/
│       │   ├── index.ts
│       │   ├── websocket-server.ts
│       │   ├── elevenlabs-client.ts
│       │   ├── twilio-handler.ts
│       │   └── session-manager.ts
│       └── tests/
│           ├── mocks/
│           │   ├── elevenlabs-mock.ts
│           │   └── twilio-mock.ts
│           └── ...
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
└── ...
```

## 🔑 Key Technical Considerations

1. **Audio Format**: Native μ-law @ 8000Hz support eliminates transcoding
2. **Latency**: Target < 150ms round-trip for natural conversation
3. **Error Handling**: Graceful degradation for network issues
4. **Scaling**: Start with single instance, plan for horizontal scaling
5. **Security**: Secure WebSocket connections, API key management

## 📊 Success Criteria

- [ ] Successful relay of audio between Twilio and ElevenLabs
- [ ] < 150ms additional latency introduced by VG
- [ ] 99%+ uptime during testing period
- [ ] Clean, maintainable codebase with > 80% test coverage
- [ ] Production deployment ready by MVP deadline

## 🚀 Next Steps

1. Set up development environment
2. Create initial project structure
3. Begin Phase 1 implementation
4. Daily progress updates to Kyle