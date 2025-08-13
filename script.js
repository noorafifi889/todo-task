const input = document.getElementById("input-add-task");
const addBtn = document.getElementById("btn-add");
const task = document.getElementById("container2");

addBtn.addEventListener("click", addTask);
input.addEventListener("keydown", (e) => { // when I enter that add susscfully
    if (e.key === "Enter") {
       addTask();
    }
});
function addTask (){
    if (input.value == "") {
        return
    }
    console.log(input.value) 
    const div = document.createElement('div');
    const taskName = document.createElement('p');
    const checkboxInput= document.createElement('input');
    const deleteBtn = document.createElement('button');
    checkboxInput.type= "checkbox"
    deleteBtn.id = "delete-btn";
    div.classList.add("newTask")
    deleteBtn.textContent="Delete"
    
    taskName.appendChild(checkboxInput);
    div.append(taskName)
    div.append(deleteBtn);
    task.append(div);
   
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
}

