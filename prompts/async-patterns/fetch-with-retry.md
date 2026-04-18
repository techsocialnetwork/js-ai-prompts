# Fetch with Retry

**Use Case:** Build a resilient HTTP client with automatic retries, timeouts, and error handling.

**Best For:** API integration, unreliable networks, production fetch wrappers

---

## The Prompt

```markdown
## Role
You are a senior JavaScript developer specializing in:
- Robust async patterns and error handling
- Network resilience and retry strategies
- Modern fetch API and AbortController
- Type-safe HTTP clients

## Task
Create a production-ready fetch wrapper with retry logic.

## Environment
- Runtime: Browser (modern) + Node.js 18+
- Module: ES Modules
- No external dependencies (native fetch only)

## Requirements

### Core Features
1. **Automatic retries** with exponential backoff
2. **Configurable timeout** per request
3. **Retry on specific status codes** (5xx, 429, network errors)
4. **Don't retry on 4xx** (client errors)
5. **Customizable retry count** (default: 3)
6. **Request/response interceptors**
7. **AbortController support** for cancellation

### API Design
```javascript
// Basic usage
const data = await fetchWithRetry('/api/users');

// With options
const data = await fetchWithRetry('/api/users', {
  method: 'POST',
  body: JSON.stringify({ name: 'John' }),
  retries: 5,
  retryDelay: 1000,
  timeout: 10000,
  onRetry: (attempt, error) => console.log(`Retry ${attempt}: ${error.message}`)
});

// With cancellation
const controller = new AbortController();
const promise = fetchWithRetry('/api/slow', { signal: controller.signal });
// Later: controller.abort();
```

### Error Handling
- Return: `{ success: boolean, data?, error?, retries? }`
- Distinguish: Network errors vs HTTP errors vs timeouts
- Include: Retry count in successful responses
- Never throw for HTTP errors (4xx, 5xx) — return them in error field

### Retry Strategy
- Delay formula: `delay = baseDelay * (2 ^ attempt) + jitter`
- Jitter: Random 0-100ms to prevent thundering herd
- Max delay: Cap at 30 seconds
- Retryable status codes: 408, 429, 500, 502, 503, 504
- Retryable errors: TypeError (network), AbortError (timeout only)

## Output Format

### 1. Main Module
```javascript
[Complete fetchWithRetry implementation]
```

### 2. Type Definitions (JSDoc)
```javascript
[All type definitions for IDE support]
```

### 3. Usage Examples
```javascript
[3-5 real-world usage examples]
```

### 4. Test Cases
```javascript
[Key test scenarios as comments]
// Test: Success on first try
// Test: Success after 2 retries
// Test: Failure after max retries
// Test: 404 should not retry
// Test: Timeout handling
// Test: AbortController cancellation
```

## Additional Requirements
- Include JSDoc for all functions and types
- Add runtime parameter validation
- Log retries for debugging (console.debug)
- Support both JSON and text responses
- Handle non-JSON error responses gracefully
```

---

## Example Output Structure

```javascript
/**
 * @typedef {Object} RetryOptions
 * @property {number} [retries=3] - Max retry attempts
 * @property {number} [retryDelay=1000] - Base delay in ms
 * @property {number} [timeout=30000] - Request timeout in ms
 * @property {function} [onRetry] - Called on each retry
 * @property {AbortSignal} [signal] - AbortController signal
 */

/**
 * Fetch with automatic retry logic
 * @param {string} url - Request URL
 * @param {RequestInit & RetryOptions} [options] - Fetch options + retry config
 * @returns {Promise<{success: boolean, data?: any, error?: Error, retries?: number}>}
 */
export async function fetchWithRetry(url, options = {}) {
  // Implementation...
}
```

---

## Variations

### Circuit Breaker Version
Add circuit breaker pattern to stop retrying after repeated failures:

```markdown
Additional requirement:
- Circuit breaker: After 5 failures in 60 seconds, fail fast for 30 seconds
- Track: Failure count per endpoint
- State: CLOSED (normal), OPEN (failing fast), HALF_OPEN (testing)
```

### Queue/Rate Limit Version
Add request queuing for rate-limited APIs:

```markdown
Additional requirement:
- Queue: Max 10 concurrent requests
- Rate limit: Respect 429 Retry-After header
- Priority: High/medium/low priority requests
```

---

## Meta

- **Created:** 2026-04-18
- **Model Tested:** GPT-4, Claude 3.5 Sonnet
- **Success Rate:** ~85% (may need tweaks for edge cases)
- **Best For:** API clients, data fetching layers, microservice communication
- **Struggles With:** Complex auth flows (OAuth refresh), streaming responses
- **Tips:**
  - Always test with actual network failures (use browser dev tools)
  - Verify retry behavior with 429 responses
  - Check memory usage with many concurrent requests
