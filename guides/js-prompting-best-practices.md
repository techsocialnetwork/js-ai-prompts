# JavaScript Prompting Best Practices

> How to get production-quality JavaScript from AI assistants

---

## 1. Always Specify the Runtime Environment

**Bad:**
```
Write a function to read a file.
```

**Good:**
```
Write a Node.js function to read a JSON file asynchronously.
- Use fs/promises, not callbacks
- Handle file not found errors gracefully
- Validate JSON structure before returning
- Target: Node.js 18+
```

---

## 2. Be Explicit About Module Systems

JavaScript has multiple module systems. Always specify:

```markdown
## Module System
- Type: ES Modules (import/export)
- Target: Browser with Vite bundler
- No CommonJS require/module.exports
```

Or for dual compatibility:
```markdown
## Module System
- Primary: ES Modules
- Provide: CommonJS wrapper for Node.js < 14
- Use: Conditional exports in package.json
```

---

## 3. Define Browser Support

```markdown
## Browser Support
- Modern: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- Polyfills: None required
- Can use: Optional chaining, nullish coalescing, BigInt
```

---

## 4. Request Modern Syntax

```markdown
## Syntax Requirements
- Use: const/let (no var)
- Use: arrow functions for callbacks
- Use: template literals for strings
- Use: destructuring for objects/arrays
- Use: optional chaining (obj?.prop)
- Use: nullish coalescing (??)
- Avoid: for loops (use forEach/map/filter/reduce)
```

---

## 5. Specify Error Handling Strategy

JavaScript has multiple error handling patterns. Choose one:

### Option A: Throw Errors
```markdown
## Error Handling
- Strategy: Throw descriptive Errors
- Wrap async calls with try/catch
- Custom error classes for domain errors
```

### Option B: Return Result Types
```markdown
## Error Handling
- Strategy: Return { success: boolean, data?, error? }
- Never throw for expected failures
- Always check success before accessing data
```

### Option C: Null Returns
```markdown
## Error Handling
- Strategy: Return null/undefined on failure
- Document what null means for each function
- Use optional chaining when consuming
```

---

## 6. Ask for JSDoc Types

Even without TypeScript, JSDoc improves AI understanding:

```markdown
## Documentation
- Include JSDoc for all functions
- Type all parameters and returns
- Document thrown errors
- Mark optional parameters
```

Example output:
```javascript
/**
 * Fetches user data from API
 * @param {string} userId - The user's unique identifier
 * @param {Object} [options] - Fetch options
 * @param {number} [options.timeout=5000] - Request timeout in ms
 * @returns {Promise<User>} The user object
 * @throws {NetworkError} When request fails
 * @throws {NotFoundError} When user doesn't exist
 */
async function fetchUser(userId, options = {}) {
  // implementation
}
```

---

## 7. Request Edge Case Handling

```markdown
## Edge Cases to Handle
- [ ] Empty arrays/objects
- [ ] Null/undefined inputs
- [ ] Type mismatches
- [ ] Very large inputs
- [ ] Malformed data
- [ ] Network failures (for async)
- [ ] Race conditions (for async)
```

---

## 8. Specify Testing Approach

```markdown
## Testing
- Framework: Vitest (or Jest)
- Coverage: All branches and edge cases
- Include: Happy path, error cases, boundary conditions
- Mock: External dependencies (fetch, localStorage, etc.)
```

---

## 9. Bundle Size Considerations

```markdown
## Bundle Size
- Priority: Keep under 1KB gzipped
- Avoid: External dependencies if possible
- Use: Tree-shakeable exports
- Measure: Include bundle size comment
```

---

## 10. Security Considerations

```markdown
## Security
- Sanitize: All user inputs
- Escape: HTML output to prevent XSS
- Validate: All data from external sources
- Avoid: eval(), innerHTML with user content
- Use: Content Security Policy compatible code
```

---

## Complete Example Prompt

```markdown
## Role
You are a senior JavaScript developer specializing in modern browser APIs.

## Task
Write a function to fetch and cache API responses in localStorage.

## Environment
- Runtime: Browser (modern Chrome, Firefox, Safari)
- Module: ES Modules (export default)
- No external dependencies

## Requirements
1. Accept URL and optional cache duration (default: 5 minutes)
2. Check localStorage before fetching
3. Return cached data if not expired
4. Fetch and cache if expired or missing
5. Handle network errors gracefully
6. Use modern syntax (async/await, optional chaining)
7. Include JSDoc types
8. Handle localStorage unavailable (private mode)

## Edge Cases
- localStorage full (QuotaExceededError)
- Invalid JSON in cache
- fetch() not available (very old browsers)
- URL with query parameters

## Error Handling
- Strategy: Return { success, data?, error?, fromCache? }
- Never throw for expected failures
- Log errors to console for debugging

## Output Format
Return ONLY the JavaScript code, no explanations.
Include a usage example in comments at the bottom.
```

---

## Anti-Patterns to Avoid

### Don't: Ask for "Best" Without Context
```
What's the best way to handle async?  # Too vague
```

### Do: Specify Constraints
```
What's the best way to handle async in a React useEffect that needs cleanup?
```

### Don't: Ignore the Ecosystem
```
Write a router from scratch.  # Why? Use existing solutions
```

### Do: Leverage the Ecosystem
```
Write a wrapper around the native fetch API that adds:
- Automatic retries with exponential backoff
- Request/response interceptors
- Timeout handling
```

---

## Quick Reference: Prompt Structure

```markdown
## Role
[Expert persona]

## Task
[Clear, actionable instruction]

## Environment
- Runtime: [Browser/Node/Both]
- Target: [Browser versions/Node version]
- Module: [ESM/CJS/UMD]

## Requirements
- [Specific requirement 1]
- [Specific requirement 2]

## Edge Cases
- [Case 1]
- [Case 2]

## Error Handling
- Strategy: [throw/return type/null]

## Output
[Format specification]
```
