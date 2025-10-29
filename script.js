// Select elements
const taskInput = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");
const clearBtn = document.getElementById("clear-btn");

let editMode = false;
let taskBeingEdited = null;

// Load tasks on page load
document.addEventListener("DOMContentLoaded", loadTasks);

// Add new task
addBtn.addEventListener("click", addTask);

// Clear all tasks
clearBtn.addEventListener("click", () => {
  localStorage.removeItem("tasks");
  taskList.innerHTML = "";
});

// Add Task Function
function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  if (editMode) {
    taskBeingEdited.querySelector(".task-text").textContent = taskText;
    taskBeingEdited.dataset.text = taskText;
    saveAllTasks();
    taskInput.value = "";
    addBtn.textContent = "Add";
    editMode = false;
    return;
  }

  const time = new Date().toLocaleString();
  const taskItem = createTaskElement(taskText, time);
  taskList.appendChild(taskItem);
  saveTaskToStorage({ text: taskText, time, completed: false });
  taskInput.value = "";
}

// Create task element
function createTaskElement(text, time, completed = false) {
  const li = document.createElement("li");
  li.dataset.text = text;

  const span = document.createElement("span");
  span.textContent = text;
  span.classList.add("task-text");

  if (completed) li.classList.add("completed");

  const timeEl = document.createElement("div");
  timeEl.textContent = `Added: ${time}`;
  timeEl.classList.add("task-time");

  const buttonsDiv = document.createElement("div");
  buttonsDiv.classList.add("task-buttons");

  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.classList.add("edit-btn");

  const delBtn = document.createElement("button");
  delBtn.textContent = "Del";
  delBtn.classList.add("delete-btn");

  // Event listeners
  span.addEventListener("click", () => {
    li.classList.toggle("completed");
    toggleCompleteInStorage(text);
  });

  editBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    taskInput.value = text;
    editMode = true;
    taskBeingEdited = li;
    addBtn.textContent = "Update";
  });

  delBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    li.remove();
    removeTaskFromStorage(text);
  });

  buttonsDiv.appendChild(editBtn);
  buttonsDiv.appendChild(delBtn);
  li.appendChild(span);
  li.appendChild(buttonsDiv);
  li.appendChild(timeEl);

  return li;
}

// Save a single task
function saveTaskToStorage(task) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Save all tasks (used when editing)
function saveAllTasks() {
  const tasks = [];
  document.querySelectorAll("#task-list li").forEach((li) => {
    tasks.push({
      text: li.querySelector(".task-text").textContent,
      time: li.querySelector(".task-time").textContent.replace("Added: ", ""),
      completed: li.classList.contains("completed"),
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load tasks from storage
function loadTasks() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach((task) => {
    const taskItem = createTaskElement(task.text, task.time, task.completed);
    taskList.appendChild(taskItem);
  });
}

// Remove a task from storage
function removeTaskFromStorage(text) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.filter((t) => t.text !== text);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Toggle completion in storage
function toggleCompleteInStorage(text) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.map((t) =>
    t.text === text ? { ...t, completed: !t.completed } : t
  );
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
