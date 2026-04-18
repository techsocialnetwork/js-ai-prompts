# Todo App - AI Prompt

This app was built using the following prompt with ChatGPT/Claude:

---

## The Prompt

```markdown
## Role
You are an expert frontend developer specializing in:
- Modern vanilla JavaScript (ES2023+)
- Clean DOM manipulation without frameworks
- Accessible, semantic HTML
- CSS with modern features (flexbox, grid, custom properties)
- localStorage persistence

## Task
Create a complete, production-ready Todo List app.

## Requirements

### Features
1. Add new todos (Enter key or button)
2. Mark todos as complete/incomplete (checkbox)
3. Delete todos (with confirmation on hover)
4. Edit todos (click text to edit, Enter to save, Escape to cancel)
5. Filter todos: All / Active / Completed
6. Clear all completed todos
7. Show count of active todos
8. Persist to localStorage

### Technical Requirements
- Single HTML file with embedded CSS
- Separate JavaScript module (app.js)
- No external dependencies (vanilla JS only)
- ES6+ syntax throughout (const/let, arrow functions, destructuring)
- Event delegation for dynamic elements
- XSS protection (escape HTML in todo text)
- Handle localStorage errors (quota exceeded, private mode)
- Responsive design (mobile-friendly)

### Code Quality
- JSDoc types for all functions
- Pure functions where possible
- Immutable state updates
- Clear separation: State → Operations → Rendering → Events
- Comments explaining non-obvious logic

### Accessibility
- Semantic HTML (header, main, button, input)
- ARIA labels where needed
- Keyboard navigation (Enter, Escape, Tab)
- Focus management
- Color contrast compliant

### Styling
- Modern, clean UI
- Smooth transitions/animations
- Visual feedback on interactions
- Empty state when no todos
- Gradient header for visual appeal

## Output Format
Provide THREE files:

1. index.html - Complete HTML with embedded CSS
2. app.js - Complete JavaScript module
3. PROMPT.md - This prompt (for documentation)

## Bonus (if time permits)
- Drag and drop to reorder todos
- Due dates with visual indicators
- Categories/tags
- Export/import todos as JSON
```

---

## What the AI Generated

This directory contains the complete working app:
- `index.html` - Semantic HTML with modern CSS
- `app.js` - Clean, modular JavaScript
- `PROMPT.md` - This documentation

## Key Patterns Demonstrated

### 1. State Management
```javascript
// Immutable updates
const toggleTodo = (id) => {
  todos = todos.map(todo =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo
  );
  saveTodos(todos);
  render();
};
```

### 2. Event Delegation
```javascript
// Single listener on container, not each item
elements.todoList.addEventListener('click', handleTodoClick);
```

### 3. XSS Protection
```javascript
const escapeHtml = (text) => {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
};
```

### 4. LocalStorage with Error Handling
```javascript
const saveTodos = (todosToSave) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todosToSave));
  } catch (error) {
    if (error.name === 'QuotaExceededError') {
      alert('Storage full! Please delete some todos.');
    }
  }
};
```

## Running the App

Simply open `index.html` in any modern browser:
```bash
# Option 1: Direct open
open index.html

# Option 2: Simple server (for ES modules)
npx serve .
# or
python -m http.server 8000
```

## Modifications Made

The AI-generated code required minimal tweaks:
- Adjusted some CSS spacing
- Added `autocomplete="off"` to input
- Minor JSDoc corrections

Overall quality: **Excellent** - production-ready with minimal edits.

---

## Meta

- **Model Used:** Claude 3.5 Sonnet
- **Success Rate:** 95% (worked almost perfectly first try)
- **Time Saved:** ~2-3 hours vs writing from scratch
- **Best For:** CRUD apps, dashboard UIs, form-heavy interfaces
