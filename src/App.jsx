import "./App.css";
import Header from "./components/Header/Header";
import { useEffect, useState } from "react";
import TodoInput from "../src/components/TodoInput/TodoInput";
import TodoList from "../src/components/TodoList/TodoList";
import Tabs from "./components/Tabs/Tabs";
import Footer from "./components/Footer/Footer";

function App() {
  const [todos, setTodos] = useState([
    {
      id: crypto.randomUUID(),
      task: "Hello, this is your first task. Click the check icon to complete it or the trash icon to delete it.",
      isCompleted: false,
      createdAt: new Date().toLocaleString(),
      completedAt: "Not completed yet",
    },
  ]);
  const [selectedTab, setSelectedTab] = useState("All");

  const handleAddTodo = (newTodo) => {
    const now = new Date();
    const newTodoList = [
      ...todos,
      {
        id: crypto.randomUUID(),
        task: newTodo,
        isCompleted: false,
        createdAt: now.toLocaleString(),
        completedAt: "Not completed yet",
      },
    ];
    setTodos(newTodoList);
    handleSaveData(newTodoList);
  };

  const handleCompleteTodo = (id) => {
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

  const handleDeleteTodo = (id) => {
    const newTodoList = todos.filter((todo) => todo.id !== id);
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
      <Footer />
    </>
  );
}

export default App;
