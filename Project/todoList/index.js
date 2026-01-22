let Task = document.querySelector(".Task");
let content = document.querySelector(".content");
let addTask = document.querySelector(".task-input-container");
let cancel = document.querySelector(".cancel-button");
let taskList = document.querySelector(".allTask ");
let addButton = document.querySelector(".add-task-button");
let inp1 = document.querySelector(".task-input");
let inp2 = document.querySelector(".task-input2");

Task.addEventListener("click", () => {
  content.style.display = "none";
  addTask.style.display = "flex";
})

cancel.addEventListener("click", () => {
  if (taskList.children.length === 0) {
    content.style.display = "flex";
    addTask.style.display = "none";
  } else {
    addTask.style.display = "none";
    AddTask();
  }
})

taskList.addEventListener("click", (e) => {
  if (e.target.className === "fas fa-trash icon-btn") {
    let ParentItem = e.target.parentElement.parentElement.parentElement;
    ParentItem.remove();
  }

  const circle = e.target.parentElement;
  if (circle.classList.contains("circle")) {
    circle.style.backgroundColor = "green";

    setTimeout(() => {
      circle.parentElement.parentElement.remove();
    }, 1500);
  }


});

addButton.addEventListener("click", () => {
  let item = document.createElement("li");
  item.innerHTML = `<div class="container">
          <div class="six-dots">
            <div class="column">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <div class="column">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
          <span class="circle">
            <i class="fa-solid fa-check"></i>
          </span>
          <p class="text-content">${inp1.value}</p>
          <button class="Edit"><i class="fas fa-pencil-alt icon-btn" title="Edit"></i></button>
          <button class="Delete"><i class="fas fa-trash icon-btn" title="Delete"></i></button>
        </div>
        <div class="subContainer">
         <p class="subText">${inp2.value}</p>
        </div>
        <hr>`;
  inp1.value = "";
  inp2.value = "";

  taskList.appendChild(item);
});

function AddTask() {
  let TaskAdd = document.createElement("div");
  TaskAdd.classList.add("Add-container")
  TaskAdd.innerHTML = `<span class="Add-circle">
                      <i class="fa-solid fa-plus"></i>
                      </span>
                      <p class="Add-text-content">Add Task</p>`;
  taskList.append(TaskAdd);
}

let Addcontainer = document.querySelector(".Add-container");

Addcontainer.addEventListener("mouseover",(e)=>{
  console.log(e);
})
