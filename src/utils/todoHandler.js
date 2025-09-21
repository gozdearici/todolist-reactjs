// Add Todo
export const addTodo = (todos, newTodo, setTodos, handleSaveData) => {
  const now = new Date();
  const newTodoItem = {
    id: crypto.randomUUID(),
    task: newTodo,
    isCompleted: false,
    createdAt: now.toLocaleString(),
    completedAt: "Not completed yet",
  };

  const newTodoList = [...todos, newTodoItem];
  setTodos(newTodoList);
  handleSaveData(newTodoList);
};

// Complete Todo or Uncomplete Todo
export const completeTodo = (id, todos, setTodos, handleSaveData) => {
  const newTodoList = todos.map((todo) => {
    if (todo.id !== id) return todo;

    const now = new Date();
    return {
      ...todo,
      isCompleted: !todo.isCompleted,
      completedAt: !todo.isCompleted ? now.toLocaleString() : "Not completed yet",
    };
  });

  setTodos(newTodoList);
  handleSaveData(newTodoList);
};

// Delete Todo
export const deleteTodo = (id, todos, setTodos, handleSaveData) => {
  const newTodoList = todos.filter((todo) => todo.id !== id);
  setTodos(newTodoList);
  handleSaveData(newTodoList);
};
