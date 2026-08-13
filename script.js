const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const clearBtn = document.getElementById('clear-btn');
const emptyMessage = document.getElementById('empty-message');

let tasks = [];

function render() {
  list.innerHTML = '';

  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.className = 'todo-item' + (task.completed ? ' completed' : '');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'todo-checkbox';
    checkbox.checked = task.completed;
    checkbox.addEventListener('change', () => toggleTask(index));

    const span = document.createElement('span');
    span.className = 'todo-text';
    span.textContent = task.text;

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Hapus';
    deleteBtn.addEventListener('click', () => deleteTask(index));

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);
    list.appendChild(li);
  });

  clearBtn.hidden = tasks.length === 0;
  emptyMessage.hidden = tasks.length > 0;
}

function addTask(text) {
  tasks.push({ text, completed: false });
  render();
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  render();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  render();
}

function clearTasks() {
  tasks = [];
  render();
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  addTask(text);
  input.value = '';
  input.focus();
});

clearBtn.addEventListener('click', clearTasks);

render();
