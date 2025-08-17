const filterscontainer = document.getElementById("filters");
const form = document.getElementById("task-form");
const todoContainer = document.getElementById("todos-Container");
const clearBtn = document.getElementById("clear-btn");

getAllTodos();

// Handle click on delete/complete buttons inside todo list
todoContainer.addEventListener("click", async (e) => {
  const btnClass = e.target.className;
  if (btnClass !== "delete" && btnClass !== "status") return;

  const todoId = e.target.parentElement.id;

  if (btnClass === "delete") {
    await axios.delete(`http://localhost:4000/todo/delete/${todoId}`);
  }

  if (btnClass === "status") {
    await axios.put(`http://localhost:4000/todo/update/${todoId}`);
  }

  getAllTodos();
});

// Fetch all todos
async function getAllTodos() {
  const res = await axios.get("http://localhost:4000/todo/all");
  const todos = res.data.todos;
  renderTodos(todos);
}

// Render todos on screen
function renderTodos(todos) {
  todoContainer.innerHTML = "";
  for (let todo of todos) {
    const div = document.createElement("div");
    div.className = "todo";
    div.innerHTML = `
      <h3>${todo.task}</h3>
      <div id=${todo._id}>
        <button class="status">${todo.status ? "Undo" : "Complete"}</button>
        <button class="delete">Delete</button>
      </div>
    `;
    todoContainer.prepend(div);
  }
}

// Add new todo
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const input = form.children[0];
  const task = input.value.trim();

  if (!task) return;

  await axios.post("http://localhost:4000/todo/create", { task });
  input.value = "";
  getAllTodos();
});

// Clear completed todos
clearBtn.addEventListener("click", async () => {
  try {
    await axios.delete("http://localhost:4000/todo/clear");
    getAllTodos();
  } catch (error) {
    console.error("Failed to clear completed todos:", error);
  }
});

// Filter todos
filterscontainer.addEventListener("click", (e) => {
  const btnId = e.target.id;
  const allBtns = filterscontainer.children;

  if (btnId === "all") {
    getFilterTodos("all");
    e.target.className = "active";
    allBtns[1].className = "";
    allBtns[2].className = "";
  } else if (btnId === "active") {
    getFilterTodos("active");
    e.target.className = "active";
    allBtns[0].className = "";
    allBtns[2].className = "";
  } else if (btnId === "completed") {
    getFilterTodos("completed");
    e.target.className = "active";
    allBtns[0].className = "";
    allBtns[1].className = "";
  }
});

// Get filtered todos
async function getFilterTodos(filterName) {
  let res = await axios.get("http://localhost:4000/todo/filter", {
    params: { filterName }
  });
  let todos = res.data.todos;
  renderTodos(todos);
}
