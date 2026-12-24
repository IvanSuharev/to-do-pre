let items = [
  'Сделать проектную работу',
  'Полить цветы',
  'Пройти туториал по Реакту',
  'Сделать фронт для своего проекта',
  'Прогуляться по улице в солнечный день',
  'Помыть посуду',
];

const listElement = document.querySelector('.to-do__list');
const formElement = document.querySelector('.to-do__form');
const inputElement = document.querySelector('.to-do__input');
const template = document.getElementById('to-do__item-template');

function loadTasks() {
  try {
    const savedTasks = JSON.parse(localStorage.getItem('tasks'));
    if (Array.isArray(savedTasks) && savedTasks.every((task) => typeof task === 'string')) {
      return savedTasks;
    }
  } catch (error) {
    console.warn('Не удалось прочитать список дел', error);
  }
  return items;
}

function getTasksFromDOM() {
  const itemsNamesElements = listElement.querySelectorAll('.to-do__item-text');
  const tasks = [];
  itemsNamesElements.forEach((element) => tasks.push(element.textContent));
  return tasks;
}

function saveTasks(tasks) {
  try {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  } catch (error) {
    console.warn('Не удалось сохранить список дел', error);
  }
}

function createItem(item) {
  const clone = template.content.querySelector('.to-do__item').cloneNode(true);
  const textElement = clone.querySelector('.to-do__item-text');
  const deleteButton = clone.querySelector('.to-do__item-button_type_delete');
  const duplicateButton = clone.querySelector('.to-do__item-button_type_duplicate');
  const editButton = clone.querySelector('.to-do__item-button_type_edit');
  let previousText = item;
  textElement.textContent = item;

  deleteButton.addEventListener('click', () => {
    clone.remove();
    saveTasks(getTasksFromDOM());
  });

  duplicateButton.addEventListener('click', () => {
    const newItem = createItem(textElement.textContent);
    listElement.prepend(newItem);
    saveTasks(getTasksFromDOM());
  });

  editButton.addEventListener('click', () => {
    previousText = textElement.textContent;
    textElement.setAttribute('contenteditable', 'true');
    textElement.focus();
  });

  textElement.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === 'Escape') {
      event.preventDefault();
      if (event.key === 'Escape') textElement.textContent = previousText;
      textElement.blur();
    }
  });

  textElement.addEventListener('blur', () => {
    textElement.textContent = textElement.textContent.trim() || previousText;
    textElement.setAttribute('contenteditable', 'false');
    saveTasks(getTasksFromDOM());
  });
  return clone;
}

formElement.addEventListener('submit', (event) => {
  event.preventDefault();
  const task = inputElement.value.trim();
  if (!task) return;
  listElement.prepend(createItem(task));
  saveTasks(getTasksFromDOM());
  formElement.reset();
});

items = loadTasks();
items.forEach((item) => listElement.append(createItem(item)));
