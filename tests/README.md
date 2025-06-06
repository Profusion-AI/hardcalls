# Hard Calls Testing Guide

## 📁 Test Organization

```
tests/
├── unit/           # Unit tests for individual components
├── integration/    # Integration tests for service interactions
└── e2e/           # End-to-end tests for complete user flows
```

## 🧪 Test Categories

### Unit Tests
- Individual function testing
- Component isolation
- Mock external dependencies
- Fast execution

### Integration Tests
- Service-to-service communication
- API endpoint testing
- WebSocket connection testing
- Database interactions

### End-to-End Tests
- Complete user journeys
- Real browser automation
- Full system testing
- Production-like environment

## 🏃 Running Tests

```bash
# Run all tests
npm test

# Run specific test suite
npm run test:unit
npm run test:integration
npm run test:e2e

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

## 📝 Writing Tests

### Naming Convention
- Test files: `*.test.ts` or `*.spec.ts`
- Test descriptions: Clear, behavior-focused
- Example: `websocket-relay.test.ts`

### Test Structure
```typescript
describe('Component/Feature Name', () => {
  beforeEach(() => {
    // Setup
  });

  afterEach(() => {
    // Cleanup
  });

  it('should perform expected behavior', () => {
    // Arrange
    // Act
    // Assert
  });
});
```

## 🎯 Coverage Goals

- Unit Tests: > 80% coverage
- Integration Tests: Critical paths covered
- E2E Tests: Core user flows covered

## 🔧 Test Utilities

### Mocks
- `tests/mocks/`: Shared mock implementations
- Mock servers for external services
- Test data factories

### Helpers
- WebSocket test utilities
- Audio sample generators
- Authentication helpers

## 📊 Test Priorities

1. **Voice Gateway WebSocket handling**
2. **Audio relay functionality**
3. **Session management**
4. **Error handling and recovery**
5. **Authentication flows**
6. **API endpoints**

## 🚀 CI/CD Integration

Tests run automatically on:
- Pull request creation
- Commits to main branch
- Pre-deployment checks

## 💡 Best Practices

1. **Keep tests fast**: Mock external services
2. **Test behavior, not implementation**: Focus on outcomes
3. **Clear test names**: Should explain what and why
4. **Isolated tests**: No dependencies between tests
5. **Clean up**: Always clean up resources