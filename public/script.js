const filterscontainer = document.getElementById("filters");
const form = document.getElementById("task-form");
const todoContainer = document.getElementById("todos-Container");

getAllTodos(); //get todos and renders it when js loads
todoContainer.addEventListener("click", async (e) => {
    const btnClass = e.target.className;
    if (btnClass != "delete" && btnClass != "status") return;
    const todoId=e.target.parentElement.id;
    if (btnClass == "delete") {
      const res=await axios.delete(`http://localhost:4000/todo/delete/${todoId}`);
    }
    if (btnClass == "status") {
     const res=await axios.put(`http://localhost:4000/todo/update/${todoId}`);
    }
getAllTodos();
})

async function getAllTodos() {
    const res = await axios.get("http://localhost:4000/todo/all");
    const todos = res.data.todos;
    renderTodos(todos);
}


function renderTodos(todos) {
    todoContainer.innerHTML="";//clears the container first then push all the todos
    for (let todo of todos) {
        const div = document.createElement("div");
        div.className = "todo";
        div.innerHTML = `<h3>${todo.task}</h3><div id=${todo._id}>
   <button class = "status">${todo.status ? "Undo" : "Complete"}</button>
   <button class = "delete">delete</button></div>`
        todoContainer.prepend(div);

    }
}



    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const input = form.children[0];
        const task = input.value;  //text that user has written in input
        const res = await axios.post("http://localhost:4000/todo/create", {
            task: task
        })
        input.value="";
        getAllTodos(); //rerender the UI with the latest todos
    })
async function getFilterTodos(filterName) {
    let res=await axios.get("http://localhost:4000/todo/filter",{
        params:{
            filterName:filterName
        }
    })
    let todos= res.data.todos;
    renderTodos(todos);
  
    
}
clearBtn.addEventListener("click", async () => {
  try {
    await axios.delete("http://localhost:4000/todo/clear");
    getAllTodos(); // Refresh the list after deletion
  } catch (error) {
    console.error("Failed to clear completed todos:", error);
  }
});  




    filterscontainer.addEventListener("click", (e) => {
    const btnId = e.target.id;
    const allBtns = filterscontainer.children;
   // const form = document.getElementById("task-form");



    if (btnId == "all") {
        getFilterTodos("all")
        e.target.className = "active";
        allBtns[1].className = "";
        allBtns[2].className = "";
    }
    else if (btnId == "active") {
         getFilterTodos("active")
        e.target.className = "active";
        allBtns[0].className = "";
        allBtns[2].className = "";
    }
    else if (btnId == "completed") {
         getFilterTodos("completed")
        e.target.className = "active";
        allBtns[0].className = "";
        allBtns[1].className = "";
    }

})