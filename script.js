const inputTask = document.getElementById("input-task");
const from = document.getElementById("form");
const containerTask = document.getElementById("container2");

function handler(e) {
  e.preventDefault();
  //create a element
  const id = "task-" + Date.now();
  const value = inputTask.value;
  if (!value) return;
  const task = createATask(id, value);
  containerTask.append(task);
  saveToStorage(id, value);
}
from.addEventListener("submit", handler);

function saveToStorage(id, value) {
  const storeList = localStorage.getItem("tasks");
  const parseList = JSON.parse(storeList) || [];
  parseList.push({ id, value });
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
   
<<<<<<< HEAD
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
=======
taskName.append(input.value);
   input.value = "";// to return a input is empty 
}

//Event delegation
task.addEventListener("click", (e) => {
  if (e.target.id == "delete-btn") {// if a target is deletebtn ->  delete if 
   deleteTask(e)
  }
  if (e.target.type === "checkbox") {
    clickToCheckBox(e);
  }
})
function deleteTask(e) {
    console.log("clicked")
    
    e.target.parentElement.remove(); //target => deltebtn , parent => div
}

function clickToCheckBox(e) {
    console.log("click");
    if (e.target.checked) {
      e.target.parentElement.parentElement.style.backgroundColor = "#adadadff"; 
      e.target.parentElement.parentElement.style.textDecoration =
        "line-through";
    }
    else {
         e.target.parentElement.parentElement.style.backgroundColor =
           "";
         e.target.parentElement.parentElement.style.textDecoration =
           "";
    }
>>>>>>> 43eba106fc6e862631326b75baeec684c7f505ba
}

document.addEventListener("DOMContentLoaded", (e) => {
  const storeList = localStorage.getItem("tasks");
  const parseList = JSON.parse(storeList) || [];
  const element = parseList.map((item) => createATask(item.id, item.value));
  containerTask.append(...element);
});
