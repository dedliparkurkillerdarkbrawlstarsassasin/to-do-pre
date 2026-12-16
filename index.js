let items = [
  "Сделать проектную работу",
  "Полить цветы",
  "Пройти туториал по Реакту",
  "Сделать фронт для своего проекта",
  "Прогуляться по улице в солнечный день",
  "Помыть посуду",
];

const listElement = document.querySelector(".to-do__list");
const formElement = document.querySelector(".to-do__form");
const inputElement = document.querySelector(".to-do__input");
const templateElement = document.querySelector("#to-do__item-template");
const storageKey = "tasks";

function loadTasks() {
  try {
    const savedTasks = JSON.parse(localStorage.getItem(storageKey));
    const isValid =
      Array.isArray(savedTasks) &&
      savedTasks.every((task) => typeof task === "string");

    return isValid ? savedTasks : items;
  } catch {
    return items;
  }
}

function getTasksFromDOM() {
  const itemsNamesElements = listElement.querySelectorAll(".to-do__item-text");
  const tasks = [];

  itemsNamesElements.forEach((itemNameElement) => {
    tasks.push(itemNameElement.textContent);
  });

  return tasks;
}

function saveTasks(tasks) {
  localStorage.setItem(storageKey, JSON.stringify(tasks));
}

function saveCurrentTasks() {
  const tasks = getTasksFromDOM();
  saveTasks(tasks);
}

function createItem(item) {
  const clone = templateElement.content
    .querySelector(".to-do__item")
    .cloneNode(true);
  const textElement = clone.querySelector(".to-do__item-text");
  const deleteButton = clone.querySelector(".to-do__item-button_type_delete");
  const duplicateButton = clone.querySelector(".to-do__item-button_type_duplicate");
  const editButton = clone.querySelector(".to-do__item-button_type_edit");

  textElement.textContent = item;

  deleteButton.addEventListener("click", () => {
    clone.remove();
    saveCurrentTasks();
  });

  duplicateButton.addEventListener("click", () => {
    const itemName = textElement.textContent;
    const newItem = createItem(itemName);
    listElement.prepend(newItem);
    saveCurrentTasks();
  });

  editButton.addEventListener("click", () => {
    textElement.setAttribute("contenteditable", "true");
    textElement.focus();
  });

  textElement.addEventListener("blur", () => {
    textElement.setAttribute("contenteditable", "false");
    textElement.textContent = textElement.textContent.trim();

    if (!textElement.textContent) {
      clone.remove();
    }

    saveCurrentTasks();
  });

  return clone;
}

formElement.addEventListener("submit", (evt) => {
  evt.preventDefault();

  const itemName = inputElement.value.trim();

  if (itemName) {
    const newItem = createItem(itemName);
    listElement.prepend(newItem);
    saveCurrentTasks();
  }

  inputElement.value = "";
});

items = loadTasks();

items.forEach((item) => {
  const itemElement = createItem(item);
  listElement.append(itemElement);
});
