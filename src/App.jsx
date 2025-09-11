import "./App.css";
import Header from "./components/Header/Header";
import { useEffect, useState } from "react";
import TodoInput from "../src/components/TodoInput/TodoInput";
import TodoList from "../src/components/TodoList/TodoList";
import Tabs from "./components/Tabs/Tabs";

function App() {
  const now = new Date();
  const [todos, setTodos] = useState([
    {
      task: "Hello, this is your first task. Click the check icon to complete it or the trash icon to delete it.",
      isCompleted: false,
      createdAt: now.toLocaleString(),
      completedAt: "Not completed yet",
    },
  ]);
  const [selectedTab, setSelectedTab] = useState("All");

  const handleAddTodo = (newTodo) => {
    const newTodoList = [
      ...todos,
      { task: newTodo, isCompleted: false, createdAt: now.toLocaleString(), completedAt: "Not completed yet" },
    ];
    setTodos(newTodoList);
    handleSaveData(newTodoList);
  };

  const handleCompleteTodo = (index) => {
    let newTodoList = todos.map((todo, todoIndex) => {
      if (todoIndex === index) {
        return {
          ...todo,
          isCompleted: !todo.isCompleted,
          completedAt: !todo.isCompleted ? now.toLocaleString() : "Not completed yet",
        };
      }
      return todo;
    });

    setTodos(newTodoList);
    handleSaveData(newTodoList);
  };

  const handleDeleteTodo = (index) => {
    let newTodoList = todos.filter((todo, todosIndex) => {
      return todosIndex !== index;
    });

    setTodos(newTodoList);
    handleSaveData(newTodoList);
  };

  const handleSaveData = (currentTodos) => {
    localStorage.setItem("todo-app", JSON.stringify({ todos: currentTodos }));
  };

  useEffect(() => {
    const savedTodos = JSON.parse(localStorage.getItem("todo-app"));

    if (savedTodos && savedTodos.todos?.length > 0) {
      setTodos([...savedTodos.todos]);
    }
  }, []);

  return (
    <>
      <Header />
      <Tabs todos={todos} selectedTab={selectedTab} setSelectedTab={setSelectedTab} />
      <main>
        <TodoInput handleAddTodo={handleAddTodo} />
        <TodoList
          todos={todos}
          selectedTab={selectedTab}
          handleDeleteTodo={handleDeleteTodo}
          handleCompleteTodo={handleCompleteTodo}
        />
      </main>
    </>
  );
}

export default App;
