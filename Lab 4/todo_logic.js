const taskList = document.getElementById("taskList");
const addBtn = document.getElementById("addBtn");
const taskBox = document.getElementById("taskBox");
const filters = document.querySelectorAll(".filter");

let tasks = [];
let view = "all";

addBtn.addEventListener("click", addTask);

function addTask() {
  const value = taskBox.value.trim();
  if (value === "") return;
  tasks.push({ label: value, done: false });
  taskBox.value = "";
  displayTasks();
}

function displayTasks() {
  taskList.innerHTML = "";
  let visibleTasks = [];

  switch (view) {
    case "active":
      visibleTasks = tasks.filter((t) => !t.done);
      break;
    case "completed":
      visibleTasks = tasks.filter((t) => t.done);
      break;
    default:
      visibleTasks = [...tasks];
  }

  visibleTasks.forEach((t) => {
    const item = document.createElement("li");
    const wrapper = document.createElement("div");
    const check = document.createElement("input");
    const text = document.createElement("span");
    const remove = document.createElement("button");

    check.type = "checkbox";
    check.checked = t.done;
    text.textContent = t.label;
    remove.textContent = "✖";

    check.addEventListener("change", () => {
      t.done = check.checked;
      displayTasks();
    });

    remove.addEventListener("click", () => {
      tasks = tasks.filter((task) => task !== t);
      displayTasks();
    });

    wrapper.classList.add("task-item");
    wrapper.append(check, text, remove);
    item.appendChild(wrapper);
    taskList.appendChild(item);
  });
}

filters.forEach((btn) => {
  btn.addEventListener("click", () => {
    filters.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    view = btn.dataset.type;
    displayTasks();
  });
});
