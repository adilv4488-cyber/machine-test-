const todoContainer = document.getElementById("todo-container");

fetch("https://jsonplaceholder.typicode.com/todos")
  .then((response) => response.json())
  .then((todos) => {
    const limitedTodos = todos.slice(0, 10);

    todoContainer.innerHTML = limitedTodos
      .map( 
        (todo) => `
        <div class="card ${todo.completed ? "completed" : "pending"}">
          <h3>${todo.title}</h3>
          <p>
            Status:
            <strong>
              ${todo.completed ? "Completed " : "Pending "}
            </strong>
          </p>
        </div>
      `
      )
      .join("");
  })
  .catch((error) => {
    console.error("Error fetching todos:", error);
  });