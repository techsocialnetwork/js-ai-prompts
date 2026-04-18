# JavaScript Prompt Template

Use this as the foundation for any JavaScript-related prompt.

---

## Role

```
You are a [SENIOR/EXPERT] JavaScript developer specializing in:
- [DOMAIN 1: e.g., React/Vue/Angular]
- [DOMAIN 2: e.g., Node.js/Express]
- [DOMAIN 3: e.g., Performance optimization]

Your code is:
- Clean and maintainable
- Well-documented with JSDoc
- Following modern ES2023+ standards
- Production-ready with error handling
```

---

## Task

```
[Clear, specific description of what to build]

Example outputs:
- A function that [DOES X]
- A module that provides [Y functionality]
- A complete [COMPONENT/APP/SCRIPT] that [ACHIEVES Z]
```

---

## Environment

```markdown
### Runtime
- Primary: [Browser/Node.js/Both]
- Browser support: [Chrome XX+, Firefox XX+, Safari XX+]
- Node.js version: [18+/20+/LTS]

### Module System
- Type: [ES Modules (import/export) / CommonJS (require) / UMD]
- Bundler: [Vite/Webpack/Rollup/None]
- Transpilation: [TypeScript/Babel/None]

### Dependencies
- Allowed: [List external libraries if any]
- Forbidden: [jQuery/Lodash/etc. - or "No external deps"]
```

---

## Requirements

### Functional Requirements
- [ ] Feature 1: [Description]
- [ ] Feature 2: [Description]
- [ ] Feature 3: [Description]

### Code Quality Requirements
- [ ] Use modern syntax (const/let, arrow functions, template literals)
- [ ] Include JSDoc type annotations
- [ ] Handle all edge cases: [list specific ones]
- [ ] No console.log in production code (use proper logging)
- [ ] Follow [Airbnb/Google/Standard] style guide

### Performance Requirements
- [ ] Time complexity: [O(n), O(log n), etc.]
- [ ] Space complexity: [O(1), O(n), etc.]
- [ ] Bundle size: [Target size or "optimize for size"]
- [ ] Avoid: [unnecessary re-renders, memory leaks, etc.]

---

## Error Handling

```markdown
### Strategy
- [ ] Throw descriptive errors for programming errors
- [ ] Return result objects for expected failures: `{ success, data?, error? }`
- [ ] Use try/catch for async operations
- [ ] Validate all inputs with clear error messages

### Specific Cases
- [ ] Network failures
- [ ] Invalid user input
- [ ] Missing data/undefined values
- [ ] Rate limiting / throttling
- [ ] localStorage unavailable (private mode)
```

---

## API Design

```javascript
// Desired interface - show how the code should be used

// Example 1: Basic usage
const result = myFunction(input);

// Example 2: With options
const result = myFunction(input, {
  option1: 'value',
  option2: true
});

// Example 3: Async
const result = await myAsyncFunction(input);

// Example 4: Class/Module
const instance = new MyClass(config);
const result = instance.method(input);
```

---

## Input/Output

### Input
```javascript
// Example input data structure
const exampleInput = {
  id: '123',
  name: 'Example',
  items: [1, 2, 3]
};
```

### Expected Output
```javascript
// Example expected output
const expectedOutput = {
  success: true,
  data: {
    processed: true,
    result: [2, 4, 6]
  }
};
```

---

## Edge Cases

```markdown
Must handle:
1. [Empty arrays/objects]
2. [Null/undefined inputs]
3. [Type mismatches]
4. [Very large inputs]
5. [Unicode/special characters]
6. [Concurrent operations (for async)]
```

---

## Testing

```markdown
### Test Cases Needed
1. **Happy path**: [Normal input, expected output]
2. **Empty input**: [What happens with empty/null]
3. **Invalid input**: [Type errors, malformed data]
4. **Boundary**: [Max length, zero values, etc.]
5. **Error recovery**: [How it handles failures]

### Test Framework
- [Jest/Vitest/Mocha] for unit tests
- Include test file with implementation
```

---

## Output Format

```markdown
Provide:

1. **Main implementation** - Complete, working code
2. **Type definitions** - JSDoc or TypeScript
3. **Usage examples** - 3-5 real-world examples
4. **Test file** - Unit tests covering edge cases
5. **README section** - Brief documentation

Code style:
- 2 spaces indentation
- Single quotes for strings
- Trailing commas
- Max line length: 100 characters
```

---

## Additional Context

```
[Any background information, constraints, or specific approaches to avoid]

Example:
- "Don't use regex for HTML parsing"
- "Must work without build step"
- "Previous approach had performance issues with large datasets"
```

---

## Evaluation Criteria

```markdown
The solution will be evaluated on:
1. [Correctness - handles all requirements]
2. [Code quality - readable, maintainable]
3. [Performance - meets complexity targets]
4. [Error handling - graceful failures]
5. [Documentation - clear JSDoc/comments]
```
