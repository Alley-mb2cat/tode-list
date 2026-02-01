// Get DOM elements
const todoInput = document.getElementById('todoInput');
const descriptionInput = document.getElementById('descriptionInput');
const addButton = document.getElementById('addButton');
const todoList = document.getElementById('todoList');

// Array to store todos
let todos = [];

// Function to create a todo item element
function createTodoElement(todo) {
    const todoItem = document.createElement('div');
    todoItem.className = 'todo-item';
    todoItem.dataset.id = todo.id;
    
    if (todo.completed) {
        todoItem.classList.add('completed');
    }
    
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'todo-checkbox';
    checkbox.checked = todo.completed;
    checkbox.addEventListener('change', () => toggleTodo(todo.id));
    
    const content = document.createElement('div');
    content.className = 'todo-content';
    
    const text = document.createElement('div');
    text.className = 'todo-text';
    text.textContent = todo.text;
    
    content.appendChild(text);
    
    // Add description if it exists
    if (todo.description && todo.description.trim()) {
        const description = document.createElement('div');
        description.className = 'todo-description';
        description.textContent = todo.description;
        content.appendChild(description);
    }
    
    const deleteButton = document.createElement('button');
    deleteButton.className = 'delete-button';
    deleteButton.textContent = 'Delete';
    deleteButton.addEventListener('click', () => deleteTodo(todo.id));
    
    todoItem.appendChild(checkbox);
    todoItem.appendChild(content);
    todoItem.appendChild(deleteButton);
    
    return todoItem;
}

// Function to render all todos
function renderTodos() {
    todoList.innerHTML = '';
    todos.forEach(todo => {
        const todoElement = createTodoElement(todo);
        todoList.appendChild(todoElement);
    });
}

// Function to add a new todo
function addTodo() {
    const text = todoInput.value.trim();
    
    if (text === '') {
        return; // Don't add empty todos
    }
    
    const description = descriptionInput.value.trim();
    
    const newTodo = {
        id: Date.now(),
        text: text,
        description: description,
        completed: false
    };
    
    todos.push(newTodo);
    
    // Clear inputs
    todoInput.value = '';
    descriptionInput.value = '';
    
    // Render todos
    renderTodos();
}

// Function to toggle todo completion
function toggleTodo(id) {
    const todo = todos.find(t => t.id === id);
    if (todo) {
        todo.completed = !todo.completed;
        renderTodos();
    }
}

// Function to delete a todo
function deleteTodo(id) {
    todos = todos.filter(t => t.id !== id);
    renderTodos();
}

// Event listeners
addButton.addEventListener('click', addTodo);

// Allow adding todo with Enter key
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTodo();
    }
});

// Initial render
renderTodos();
