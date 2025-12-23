const todoInput = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const todoList = document.getElementById("todo-list");
console.dir(addBtn);
let todoArray = [];
function addTaskTodo() {
  if (todoInput.value.trim() === "") return;
  todoArray.push(todoInput.value);
  renderTodo();
}

function editTodo(index) {
  todoInput.value = todoArray[index];

  addBtn.textContent = "Update Task";
  addBtn.onclick = function () {
    if (todoInput.value.trim() !== "") {
      todoArray[index] = todoInput.value;
      renderTodo();
      addBtn.innerHTML = `<i class="fas fa-plus"></i> Add Task`;
      addBtn.onclick = addTaskTodo;
    }
  };
}

function deleteTodo(index) {
  todoArray.splice(index, 1);
  renderTodo();
}

function renderTodo() {
  todoList.innerHTML = "";
  for (let i = 0; i < todoArray.length; i++) {
    todoList.innerHTML += `
    <li>
      <span class="todo-text">${todoArray[i]}</span>
      <div class="actions">
        <button class="edit-btn" onclick="editTodo(${i})">Edit</button>
        <button class="delete-btn" onclick="deleteTodo(${i})">Delete</button>
      </div>
    </li> `;
  }
  todoInput.value = "";
}
