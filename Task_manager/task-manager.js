const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const timeInput = document.getElementById("timeInput");
const taskList = document.getElementById("taskList");

let tasks = [];

taskForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const taskText = taskInput.value.trim();
  const date = dateInput.value;
  const time = timeInput.value;

  if (taskText && date && time) {
    const task = {
      id: Date.now(), // unique ID
      text: taskText,
      date,
      time,
      done: false,
    };

    tasks.push(task);
    renderTask(task);
    taskInput.value = "";
    dateInput.value = "";
    timeInput.value = "";
  }
});

function renderTask(task) {
  const li = document.createElement("li");
  li.setAttribute("data-id", task.id);
  li.innerHTML = `
    <span><strong>${task.text}</strong> — ${task.date} at ${task.time}</span>
    <button onclick="markComplete(${task.id})">Done</button>
  `;
  taskList.appendChild(li);
}

function markComplete(id) {
  const task = tasks.find((t) => t.id === id);
  if (task) {
    task.done = true;
    const li = document.querySelector(`li[data-id="${id}"]`);
    if (li) li.classList.add("completed");
  }
}

// Reminder checker
setInterval(() => {
  const now = new Date();
  const currentDate = now.toISOString().split("T")[0];
  const currentTime = now.toTimeString().slice(0, 5); // HH:MM

  tasks.forEach((task) => {
    if (!task.done && task.date === currentDate && task.time === currentTime) {
      alert(`⏰ Reminder: ${task.text}`);
    }
  });
}, 60000); // Check every minute
