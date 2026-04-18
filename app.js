/**
 * Todo App - Built with AI Prompts
 * 
 * This app demonstrates modern JavaScript patterns:
 * - ES6+ modules and syntax
 * - localStorage persistence
 * - Event delegation
 * - Functional state management
 * - DOM manipulation best practices
 */

// ============================================
// State Management
// ============================================

const STORAGE_KEY = 'ai-todo-app-v1';

/**
 * @typedef {Object} Todo
 * @property {string} id - Unique identifier
 * @property {string} text - Todo content
 * @property {boolean} completed - Completion status
 * @property {number} createdAt - Timestamp
 */

/** @type {Todo[]} */
let todos = [];

/** @type {'all'|'active'|'completed'} */
let currentFilter = 'all';

// ============================================
// Storage
// ============================================

/**
 * Load todos from localStorage
 * @returns {Todo[]}
 */
const loadTodos = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Failed to load todos:', error);
    return [];
  }
};

/**
 * Save todos to localStorage
 * @param {Todo[]} todosToSave
 */
const saveTodos = (todosToSave) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todosToSave));
  } catch (error) {
    console.error('Failed to save todos:', error);
    // Handle quota exceeded
    if (error.name === 'QuotaExceededError') {
      alert('Storage full! Please delete some todos.');
    }
  }
};

// ============================================
// Todo Operations
// ============================================

/**
 * Generate unique ID
 * @returns {string}
 */
const generateId = () => `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

/**
 * Add new todo
 * @param {string} text
 */
const addTodo = (text) => {
  const trimmed = text.trim();
  if (!trimmed) return;
  
  const newTodo = {
    id: generateId(),
    text: trimmed,
    completed: false,
    createdAt: Date.now()
  };
  
  todos = [newTodo, ...todos];
  saveTodos(todos);
  render();
};

/**
 * Toggle todo completion
 * @param {string} id
 */
const toggleTodo = (id) => {
  todos = todos.map(todo =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo
  );
  saveTodos(todos);
  render();
};

/**
 * Delete todo
 * @param {string} id
 */
const deleteTodo = (id) => {
  todos = todos.filter(todo => todo.id !== id);
  saveTodos(todos);
  render();
};

/**
 * Edit todo text
 * @param {string} id
 * @param {string} newText
 */
const editTodo = (id, newText) => {
  const trimmed = newText.trim();
  if (!trimmed) {
    deleteTodo(id);
    return;
  }
  
  todos = todos.map(todo =>
    todo.id === id ? { ...todo, text: trimmed } : todo
  );
  saveTodos(todos);
  render();
};

/**
 * Clear all completed todos
 */
const clearCompleted = () => {
  todos = todos.filter(todo => !todo.completed);
  saveTodos(todos);
  render();
};

/**
 * Set current filter
 * @param {'all'|'active'|'completed'} filter
 */
const setFilter = (filter) => {
  currentFilter = filter;
  render();
};

// ============================================
// DOM Elements
// ============================================

const elements = {
  todoInput: document.getElementById('todoInput'),
  addBtn: document.getElementById('addBtn'),
  todoList: document.getElementById('todoList'),
  emptyState: document.getElementById('emptyState'),
  activeCount: document.getElementById('activeCount'),
  itemsLeft: document.getElementById('itemsLeft'),
  clearCompleted: document.getElementById('clearCompleted'),
  filterBtns: document.querySelectorAll('.filter-btn')
};

// ============================================
// Rendering
// ============================================

/**
 * Get filtered todos based on current filter
 * @returns {Todo[]}
 */
const getFilteredTodos = () => {
  switch (currentFilter) {
    case 'active':
      return todos.filter(t => !t.completed);
    case 'completed':
      return todos.filter(t => t.completed);
    default:
      return todos;
  }
};

/**
 * Create todo item HTML element
 * @param {Todo} todo
 * @returns {HTMLElement}
 */
const createTodoElement = (todo) => {
  const li = document.createElement('li');
  li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
  li.dataset.id = todo.id;
  
  li.innerHTML = `
    <input 
      type="checkbox" 
      class="todo-checkbox" 
      ${todo.completed ? 'checked' : ''}
      aria-label="Mark as ${todo.completed ? 'incomplete' : 'complete'}"
    >
    <span class="todo-text">${escapeHtml(todo.text)}</span>
    <input 
      type="text" 
      class="todo-edit-input" 
      value="${escapeHtml(todo.text)}"
    >
    <button class="delete-btn" aria-label="Delete todo">Delete</button>
  `;
  
  return li;
};

/**
 * Escape HTML to prevent XSS
 * @param {string} text
 * @returns {string}
 */
const escapeHtml = (text) => {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
};

/**
 * Render the entire app
 */
const render = () => {
  const filtered = getFilteredTodos();
  const activeCount = todos.filter(t => !t.completed).length;
  const completedCount = todos.length - activeCount;
  
  // Update stats
  elements.activeCount.textContent = activeCount;
  elements.itemsLeft.textContent = `${activeCount} item${activeCount !== 1 ? 's' : ''} left`;
  
  // Show/hide clear completed button
  elements.clearCompleted.style.display = completedCount > 0 ? 'block' : 'none';
  
  // Show empty state or list
  if (todos.length === 0) {
    elements.todoList.style.display = 'none';
    elements.emptyState.style.display = 'block';
    elements.emptyState.querySelector('p').textContent = 'No todos yet. Add one above!';
  } else if (filtered.length === 0) {
    elements.todoList.style.display = 'none';
    elements.emptyState.style.display = 'block';
    elements.emptyState.querySelector('p').textContent = 
      currentFilter === 'completed' 
        ? 'No completed todos yet.' 
        : 'No active todos. Great job!';
  } else {
    elements.todoList.style.display = 'block';
    elements.emptyState.style.display = 'none';
    
    // Render list (simple approach - replace all)
    elements.todoList.innerHTML = '';
    filtered.forEach(todo => {
      elements.todoList.appendChild(createTodoElement(todo));
    });
  }
  
  // Update filter buttons
  elements.filterBtns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === currentFilter);
  });
};

// ============================================
// Event Handlers
// ============================================

/**
 * Handle add button click
 */
const handleAdd = () => {
  const text = elements.todoInput.value;
  if (text.trim()) {
    addTodo(text);
    elements.todoInput.value = '';
    elements.addBtn.disabled = true;
    elements.todoInput.focus();
  }
};

/**
 * Handle input changes (enable/disable add button)
 */
const handleInput = () => {
  elements.addBtn.disabled = !elements.todoInput.value.trim();
};

/**
 * Handle Enter key in input
 * @param {KeyboardEvent} e
 */
const handleKeyDown = (e) => {
  if (e.key === 'Enter' && !elements.addBtn.disabled) {
    handleAdd();
  }
};

/**
 * Handle clicks on todo list (event delegation)
 * @param {MouseEvent} e
 */
const handleTodoClick = (e) => {
  const todoItem = e.target.closest('.todo-item');
  if (!todoItem) return;
  
  const id = todoItem.dataset.id;
  
  // Checkbox click
  if (e.target.classList.contains('todo-checkbox')) {
    toggleTodo(id);
    return;
  }
  
  // Delete button click
  if (e.target.classList.contains('delete-btn')) {
    deleteTodo(id);
    return;
  }
  
  // Text click (start editing)
  if (e.target.classList.contains('todo-text')) {
    startEditing(todoItem, id);
  }
};

/**
 * Start editing a todo
 * @param {HTMLElement} todoItem
 * @param {string} id
 */
const startEditing = (todoItem, id) => {
  const textSpan = todoItem.querySelector('.todo-text');
  const editInput = todoItem.querySelector('.todo-edit-input');
  
  textSpan.classList.add('editing');
  editInput.classList.add('editing');
  editInput.focus();
  editInput.select();
  
  const saveEdit = () => {
    editTodo(id, editInput.value);
  };
  
  const cancelEdit = () => {
    render(); // Re-render to cancel
  };
  
  editInput.addEventListener('blur', saveEdit, { once: true });
  editInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      saveEdit();
    } else if (e.key === 'Escape') {
      cancelEdit();
    }
  });
};

/**
 * Handle filter button clicks
 * @param {MouseEvent} e
 */
const handleFilterClick = (e) => {
  const filter = e.target.dataset.filter;
  if (filter) {
    setFilter(filter);
  }
};

// ============================================
// Initialization
// ============================================

/**
 * Initialize the app
 */
const init = () => {
  // Load saved todos
  todos = loadTodos();
  
  // Bind events
  elements.addBtn.addEventListener('click', handleAdd);
  elements.todoInput.addEventListener('input', handleInput);
  elements.todoInput.addEventListener('keydown', handleKeyDown);
  elements.todoList.addEventListener('click', handleTodoClick);
  elements.clearCompleted.addEventListener('click', clearCompleted);
  
  elements.filterBtns.forEach(btn => {
    btn.addEventListener('click', handleFilterClick);
  });
  
  // Initial render
  render();
  
  // Focus input on load
  elements.todoInput.focus();
};

// Start the app
init();
