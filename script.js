document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('form');
  const input = document.getElementById('new-task');
  const taskList = document.getElementById('task-list');
  const filterButtons = document.querySelectorAll('nav[aria-label="Фильтры задач"] button');
  const tasksLeft = document.getElementById('tasks-left');

  const STORAGE_KEY = 'todo-tasks';

  let currentFilter = 'all';
  let tasks = loadTasks();

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    addTask();
  });

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const label = button.textContent.trim();

      if (label === 'Все') {
        currentFilter = 'all';
      } else if (label === 'Активные') {
        currentFilter = 'active';
      } else if (label === 'Готовые') {
        currentFilter = 'completed';
      }

      filterButtons.forEach((btn) => btn.classList.remove('active'));
      button.classList.add('active');

      applyFilter();
    });
  });

  function loadTasks() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return [];
    }

    try {
      const parsed = JSON.parse(stored);
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      return [];
    }
  }

  function saveTasks() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }

  function addTask() {
    const text = input.value.trim();
    if (text === '') {
      return;
    }

    const task = {
      id: Date.now().toString(),
      text: text,
      completed: false
    };

    tasks.push(task);
    saveTasks();

    renderTask(task);

    applyFilter();
    updateCounter();

    input.value = '';
    input.focus();
  }

  function renderTask(task) {
    const li = document.createElement('li');
    li.dataset.id = task.id;

    if (task.completed) {
      li.classList.add('completed');
    }

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.completed;

    checkbox.addEventListener('change', () => {
      task.completed = checkbox.checked;
      li.classList.toggle('completed', task.completed);
      saveTasks();
      applyFilter();
      updateCounter();
    });

    const span = document.createElement('span');
    span.textContent = task.text;

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.textContent = 'Удалить';

    deleteBtn.addEventListener('click', () => {
      tasks = tasks.filter((t) => t.id !== task.id);
      saveTasks();
      li.remove();
      applyFilter();
      updateCounter();
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  }

  function applyFilter() {
    const items = taskList.querySelectorAll('li');

    items.forEach((li) => {
      const isCompleted = li.classList.contains('completed');

      if (currentFilter === 'all') {
        li.style.display = '';
      } else if (currentFilter === 'active') {
        li.style.display = isCompleted ? 'none' : '';
      } else if (currentFilter === 'completed') {
        li.style.display = isCompleted ? '' : 'none';
      }
    });
  }

  function updateCounter() {
    const activeCount = tasks.filter((t) => !t.completed).length;
    tasksLeft.textContent = activeCount;
  }

  function init() {
    filterButtons.forEach((btn) => {
      if (btn.textContent.trim() === 'Все') {
        btn.classList.add('active');
      }
    });

    tasks.forEach((task) => renderTask(task));

    applyFilter();
    updateCounter();
  }

  init();
});