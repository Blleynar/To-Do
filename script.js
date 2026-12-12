document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('form');
  const input = document.getElementById('new-task');
  const taskList = document.getElementById('task-list');

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    addTask();
  });

  function addTask() {
    const text = input.value.trim();
    if (text === '') {
      return;
    }

    const li = document.createElement('li');

    const span = document.createElement('span');
    span.textContent = text;

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.textContent = 'Удалить';

    deleteBtn.addEventListener('click', () => {
      li.remove();
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);

    input.value = '';
    input.focus();
  }
});