const inputTask = document.getElementById("input-task");
const from = document.getElementById("form");
const containerTask = document.getElementById("container2");

function handleTaskSubmit(e) {
  e.preventDefault();
  //create a element
  const id = "task-" + Date.now();
  const value = inputTask.value;
  if (!value) return;
  const task = createATask(id, value);
  containerTask.append(task);
  saveToStorage(id, value);
}
from.addEventListener("submit", handleTaskSubmit);

function saveToStorage(id, value) {
  const storeList = localStorage.getItem("tasks");
  const parseList = JSON.parse(storeList) || [];
  parseList.push({ id, value, completed: false });
  const stringifyList = JSON.stringify(parseList);
  localStorage.setItem("tasks", stringifyList);
}
function createATask(id, value) {
  const task = document.createElement("div");
  task.classList.add("newTask");
  task.id = "newTask";
  task.setAttribute("id", `task-item-${id}`);

  const divContainer = document.createElement("div");
  divContainer.classList.add("divContainar");
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.id = id;
  const taskName = document.createElement("label");
  taskName.htmlFor = id;
  taskName.textContent = value;
  divContainer.append(checkbox, taskName);

  const deleteBtn = document.createElement("p");
  deleteBtn.classList.add("delete-btn");
  deleteBtn.textContent = "Delete";
  deleteBtn.dataset.taskId = id;

  task.append(divContainer, deleteBtn);
  inputTask.value = "";
  return task;
}

containerTask.addEventListener("click", (e) => {
  if (e.target.classList.contains("delete-btn")) {
    const taskId = e.target.getAttribute("data-task-id");
    const removeTask = document.getElementById(`task-item-${taskId}`);

    removeTask.remove();
    removeFromStorage(taskId);
  }
});
function removeFromStorage(id) {
  const storeList = localStorage.getItem("tasks");
  const parseList = JSON.parse(storeList) || [];
  const filterList = parseList.filter((item) => item.id !== id);
  const stringifyList = JSON.stringify(filterList);
  localStorage.setItem("tasks", stringifyList);
}

//Event delegation
containerTask.addEventListener("click", (e) => {
  if (e.target.id == "delete-btn") {
    // if a target is deletebtn ->  delete if
    deleteTask(e);
  }
  if (e.target.type === "checkbox") {
    clickToCheckBox(e);
  }
});
function deleteTask(e) {
  console.log("clicked");

  e.target.parentElement.remove(); //target => deltebtn , parent => div
}

function clickToCheckBox(e) {
  const taskId = e.target.id;
  const storeList = JSON.parse(localStorage.getItem("tasks")) || [];
  const taskIndex = storeList.findIndex((item) => item.id === taskId);
  if (taskIndex !== -1) {
    storeList[taskIndex].completed = e.target.checked;
    localStorage.setItem("tasks", JSON.stringify(storeList));
  }

  const taskLabel = e.target.nextElementSibling;
  const taskDiv = e.target.closest(".newTask");

  if (e.target.checked) {
    taskDiv.style.backgroundColor = "#adadadff";
    taskLabel.style.textDecoration = "line-through";
  } else {
    taskDiv.style.backgroundColor = "";
    taskLabel.style.textDecoration = "";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const storeList = JSON.parse(localStorage.getItem("tasks")) || [];
  const element = storeList.map((item) => {
    const taskEl = createATask(item.id, item.value);
    const checkbox = taskEl.querySelector("input[type='checkbox']");
    if (item.completed) {
      checkbox.checked = true;
      taskEl.style.backgroundColor = "#adadadff";
      const label = taskEl.querySelector("label");
      label.style.textDecoration = "line-through";
    }
    return taskEl;
  });
  containerTask.append(...element);
});

