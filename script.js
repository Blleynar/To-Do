document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('form');
  const input = document.getElementById('new-task');
  const taskList = document.getElementById('task-list');
  const filterButtons = document.querySelectorAll('nav[aria-label="Фильтры задач"] button');

  let currentFilter = 'all';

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

  function addTask() {
    const text = input.value.trim();
    if (text === '') {
      return;
    }

    const li = document.createElement('li');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';

    checkbox.addEventListener('change', () => {
      li.classList.toggle('completed', checkbox.checked);
      applyFilter();
    });

    const span = document.createElement('span');
    span.textContent = text;

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.textContent = 'Удалить';

    deleteBtn.addEventListener('click', () => {
      li.remove();
      applyFilter();
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);

    applyFilter();

    input.value = '';
    input.focus();
  }

  function applyFilter() {
    const tasks = taskList.querySelectorAll('li');

    tasks.forEach((li) => {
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
  
  filterButtons.forEach((btn) => {
    if (btn.textContent.trim() === 'Все') {
      btn.classList.add('active');
    }
  });
});