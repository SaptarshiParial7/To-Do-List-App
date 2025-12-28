const taskInput = document.getElementById("taskInput");
const prioritySelect = document.getElementById("priority");
const taskList = document.getElementById("taskList");
const addBtn = document.getElementById("addBtn");
const clearAll = document.getElementById("clearAll");
const themeToggle = document.getElementById("themeToggle");
const body = document.body;

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let theme = localStorage.getItem("theme") || "dark";

body.className = theme;

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  localStorage.setItem("theme", body.className);
}

function render() {
  taskList.innerHTML = "";
  tasks.forEach((task, i) => {
    const li = document.createElement("li");
    li.textContent = task.text;
    li.className = `${task.priority} ${task.completed ? "completed" : ""}`;

    li.onclick = () => {
      task.completed = !task.completed;
      save();
      render();
    };

    const del = document.createElement("button");
    del.textContent = "✖";
    del.className = "delete-btn";
    del.onclick = (e) => {
      e.stopPropagation();
      tasks.splice(i, 1);
      save();
      render();
    };

    li.appendChild(del);
    taskList.appendChild(li);
  });
}

addBtn.onclick = () => {
  if (!taskInput.value.trim()) return;
  tasks.push({
    text: taskInput.value,
    priority: prioritySelect.value,
    completed: false
  });
  taskInput.value = "";
  save();
  render();
};

clearAll.onclick = () => {
  if (confirm("Clear all tasks?")) {
    tasks = [];
    save();
    render();
  }
};

themeToggle.onclick = () => {
  body.className = body.className === "dark" ? "light" : "dark";
  themeToggle.textContent = body.className === "dark" ? "🌙" : "☀️";
  save();
};

render();
