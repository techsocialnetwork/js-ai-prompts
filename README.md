# JavaScript AI Prompts

> Production-ready prompts for modern JavaScript development with AI assistance.

[![JavaScript](https://img.shields.io/badge/JavaScript-ES2023+-f7df1e.svg)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Node.js](https://img.shields.io/badge/Node.js-18+-339933.svg)](https://nodejs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

## 🎯 Purpose

This library provides:
- **Battle-tested prompts** for JavaScript/TypeScript development
- **Working examples** you can run immediately
- **Best practices** for AI-assisted coding
- **Common patterns** with explanations

---

## 📁 Structure

```
js-ai-prompts/
├── prompts/                    # Prompts by category
│   ├── modern-js/             # ES6+ features, modules, syntax
│   ├── async-patterns/        # Promises, async/await, error handling
│   ├── dom-manipulation/      # Vanilla JS DOM work
│   ├── api-integration/       # Fetch, error handling, retries
│   ├── testing/               # Unit tests, mocks, coverage
│   └── performance/           # Optimization, memory, profiling
├── examples/                   # Complete working projects
│   ├── todo-app/              # Full CRUD app with localStorage
│   ├── fetch-wrapper/         # Production-ready HTTP client
│   └── debounce-throttle/     # Utility functions with tests
├── guides/                     # Best practices and patterns
└── templates/                  # Reusable prompt templates
```

---

## 🚀 Quick Start

### Using a Prompt

1. Browse `prompts/` for your need
2. Copy the prompt content
3. Paste into ChatGPT, Claude, or your local LLM
4. Fill in `[VARIABLES]`
5. Iterate on output

### Running Examples

```bash
# Clone the repo
git clone https://github.com/techsocialnetwork/js-ai-prompts.git
cd js-ai-prompts

# Run an example
cd examples/todo-app
open index.html
```

---

## 📚 Categories

| Category | Prompts | Example Use |
|----------|---------|-------------|
| **Modern JS** | Arrow functions, destructuring, modules | "Refactor this to ES2023" |
| **Async Patterns** | Promises, async/await, error boundaries | "Add retry logic to this fetch" |
| **DOM Manipulation** | Event delegation, performance, accessibility | "Make this table sortable" |
| **API Integration** | Fetch wrapper, auth, rate limiting | "Build a resilient HTTP client" |
| **Testing** | Jest, Vitest, mocking, coverage | "Write tests for this function" |
| **Performance** | Memoization, lazy loading, profiling | "Optimize this render loop" |

---

## 🏗️ Best Practices

### 1. Always Specify Environment

```markdown
## Environment
- Runtime: [Browser/Node.js/Both]
- Target browsers: [Chrome 90+, Firefox 88+, Safari 14+]
- Module system: [ES Modules/CommonJS/UMD]
- Bundler: [Vite/Webpack/Rollup/None]
```

### 2. Define Error Handling Strategy

```markdown
## Error Handling
- Strategy: [throw/return null/Result type]
- Logging: [console.error/custom logger/silent]
- User feedback: [toast/modal/none]
```

### 3. Request Specific Patterns

```markdown
## Requirements
- Use modern syntax (optional chaining, nullish coalescing)
- Include JSDoc types
- Handle edge cases: [list specific ones]
- Bundle size: [optimize for/ignore]
```

---

## 💡 Example Workflow

**Goal:** Build a debounce function

1. **Use prompt:** `prompts/performance/debounce.md`
2. **Get output:** Working debounce with tests
3. **Save to:** `examples/debounce-throttle/`
4. **Document:** How it works, when to use it
5. **Iterate:** Add throttle variant, compare performance

---

## 🎓 Learning Path

1. **Start:** Read `guides/js-prompting-best-practices.md`
2. **Practice:** Run `examples/todo-app/` and modify it
3. **Build:** Use prompts to create your own utilities
4. **Share:** Contribute examples back to the repo

---

## 📊 Stats

- **Prompts:** 6 categories, growing
- **Examples:** 3 working projects
- **Best For:** Modern browser/Node.js development
- **Last Updated:** April 2026

---

## 🔗 Related

- [Python Prompt Library](https://github.com/techsocialnetwork/ai-prompt-engineering-library)
- [IBM AI Course Analytics](https://github.com/techsocialnetwork/ibm-ai-course-analytics)

---

**Status:** 🚧 Active development

*Part of the AI learning portfolio*
