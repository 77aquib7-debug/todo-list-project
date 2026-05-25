const STORAGE_KEY = "todo-app-tasks";

/** @type {{ id: string, text: string, completed: boolean }[]} */
let tasks = [];

const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const emptyState = document.getElementById("empty-state");
const statusMessage = document.getElementById("status-message");

function generateId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

function isValidTask(item) {
  return (
    item &&
    typeof item.id === "string" &&
    typeof item.text === "string" &&
    typeof item.completed === "boolean"
  );
}

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      tasks = [];
      return;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      tasks = [];
      return;
    }
    tasks = parsed.filter(isValidTask);
  } catch {
    tasks = [];
  }
}

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    hideStatus();
  } catch (err) {
    if (err instanceof DOMException && err.name === "QuotaExceededError") {
      showStatus("Storage is full. Tasks are kept for this session only.");
    } else {
      showStatus("Could not save tasks. Changes may not persist after refresh.");
    }
  }
}

function showStatus(message) {
  statusMessage.textContent = message;
  statusMessage.hidden = false;
}

function hideStatus() {
  statusMessage.hidden = true;
  statusMessage.textContent = "";
}

function addTask(text) {
  const trimmed = text.trim();
  if (!trimmed) return false;

  tasks.push({
    id: generateId(),
    text: trimmed,
    completed: false,
  });
  saveTasks();
  render();
  return true;
}

function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  saveTasks();
  render();
}

function toggleTask(id) {
  const task = tasks.find((t) => t.id === id);
  if (!task) return;
  task.completed = !task.completed;
  saveTasks();
  render();
}

function render() {
  taskList.innerHTML = "";

  const hasTasks = tasks.length > 0;
  emptyState.hidden = hasTasks;
  taskList.hidden = !hasTasks;

  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = "task-item" + (task.completed ? " is-completed" : "");
    li.dataset.id = task.id;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-checkbox";
    checkbox.id = "task-" + task.id;
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", "Mark complete: " + task.text);

    const label = document.createElement("label");
    label.className = "task-label";
    label.htmlFor = checkbox.id;
    label.textContent = task.text;

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "btn btn-delete";
    deleteBtn.setAttribute("aria-label", "Delete task: " + task.text);
    deleteBtn.textContent = "\u00d7";

    li.appendChild(checkbox);
    li.appendChild(label);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });
}

taskForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (addTask(taskInput.value)) {
    taskInput.value = "";
    taskInput.focus();
  }
});

taskList.addEventListener("change", (e) => {
  const checkbox = e.target;
  if (checkbox.type !== "checkbox") return;
  const li = checkbox.closest(".task-item");
  if (!li) return;
  toggleTask(li.dataset.id);
});

taskList.addEventListener("click", (e) => {
  const btn = e.target.closest(".btn-delete");
  if (!btn) return;
  const li = btn.closest(".task-item");
  if (!li) return;
  deleteTask(li.dataset.id);
});

loadTasks();
render();
