document.addEventListener('DOMContentLoaded', () => {
  const tasksForm = document.getElementById('tasks__form');
  const taskInput = document.getElementById('task__input');
  const tasksList = document.getElementById('tasks__list');

  if (!tasksForm || !taskInput || !tasksList) return;

  tasksForm.addEventListener('submit', (event) => {
    event.preventDefault(); 
    const taskText = taskInput.value.trim();

    if (taskText === '') return;

    const taskElement = document.createElement('div');
    taskElement.className = 'task';

    taskElement.innerHTML = `
      <div class="task__title">${taskText}</div>
      <a href="#" class="task__remove">&times;</a>
    `;

    taskElement.addEventListener('click', (e) => {
      if (e.target.classList.contains('task__remove')) {
        e.preventDefault();   
        taskElement.remove(); 
      }
    });

    tasksList.appendChild(taskElement);
    tasksForm.reset();
  });
});

