# Refactor to Modern JavaScript

**Use Case:** Transform legacy JavaScript into modern, clean ES2023+ code.

**Best For:** Code reviews, modernizing old projects, learning modern syntax

---

## The Prompt

```markdown
## Role
You are a JavaScript modernization expert specializing in:
- Converting legacy JS to ES2023+
- Improving code readability and maintainability
- Applying functional programming patterns
- Ensuring browser compatibility

## Task
Refactor the following JavaScript code to use modern best practices.

## Original Code
```javascript
[PASTE YOUR LEGACY CODE HERE]
```

## Target Environment
- Runtime: [Browser/Node.js/Both]
- Browser support: [Chrome 90+, Firefox 88+, Safari 14+]
- Module system: [ES Modules - import/export]
- Can use: ES2023 features (optional chaining, nullish coalescing, etc.)

## Refactoring Requirements

### Syntax Modernization
- [ ] Convert `var` to `const`/`let`
- [ ] Convert function declarations to arrow functions where appropriate
- [ ] Convert callbacks to async/await
- [ ] Use template literals instead of string concatenation
- [ ] Use destructuring for objects and arrays
- [ ] Use optional chaining (`?.`) for nested property access
- [ ] Use nullish coalescing (`??`) for default values
- [ ] Use logical assignment operators (`||=`, `&&=`, `??=`)
- [ ] Convert for loops to array methods (map, filter, reduce, forEach)

### Code Quality
- [ ] Add JSDoc type annotations
- [ ] Extract magic numbers/strings to named constants
- [ ] Simplify nested conditionals
- [ ] Remove redundant code
- [ ] Improve variable naming

### Error Handling
- [ ] Convert callback errors to try/catch with async/await
- [ ] Add proper error types and messages
- [ ] Handle edge cases explicitly

## Output Format

Provide THREE versions:

### 1. Side-by-Side Comparison
```javascript
// BEFORE (original)
function getUser(id) {
  var user = users.find(function(u) {
    return u.id === id;
  });
  if (user) {
    return user.name;
  } else {
    return null;
  }
}

// AFTER (modernized)
/**
 * Get user name by ID
 * @param {string|number} id - User identifier
 * @returns {string|null} User name or null if not found
 */
const getUserName = (id) => {
  const user = users.find(u => u.id === id);
  return user?.name ?? null;
};
```

### 2. Complete Modernized Code
```javascript
[FULL REFACTORED FILE]
```

### 3. Summary of Changes
- [List each change made and why]

## Additional Notes
- Keep functionality identical (no behavior changes)
- Maintain performance characteristics
- Preserve any external API/contracts
```

---

## Example Usage

### Input (Legacy Code)
```javascript
function processData(data) {
  var result = [];
  for (var i = 0; i < data.length; i++) {
    var item = data[i];
    if (item.active && item.value > 0) {
      result.push({
        id: item.id,
        name: item.name.toUpperCase(),
        total: item.value * 1.1
      });
    }
  }
  return result;
}
```

### Expected Output Structure
```javascript
/**
 * Process active items with positive values
 * @param {Array<Object>} data - Input data items
 * @returns {Array<ProcessedItem>} Filtered and transformed items
 */
const processData = (data) => {
  const TAX_RATE = 1.1;
  
  return data
    .filter(item => item?.active && item?.value > 0)
    .map(item => ({
      id: item.id,
      name: item.name?.toUpperCase() ?? '',
      total: (item.value ?? 0) * TAX_RATE
    }));
};
```

---

## Meta

- **Created:** 2026-04-18
- **Model Tested:** GPT-4, Claude 3.5 Sonnet
- **Success Rate:** ~90% for standard refactoring
- **Best For:** ES5 → ES2023 migrations, callback → async/await conversions
- **Struggles With:** Complex class hierarchies, framework-specific patterns
- **Tips:**
  - Always verify the refactored code works identically
  - Check edge cases the AI might have missed
  - Review performance implications of functional vs imperative approaches
