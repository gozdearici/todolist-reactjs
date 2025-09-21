import "./App.css";
import Header from "./components/Header/Header";
import { useEffect, useState } from "react";
import TodoList from "../src/components/TodoList/TodoList";
import Tabs from "./components/Tabs/Tabs";
import Footer from "./components/Footer/Footer";
import ModalAddTodo from "./components/ModalAddTodo/ModalAddTodo";
import SearchInput from "./components/SearchInput/SearchInput";
import { addTodo, completeTodo, deleteTodo } from "./utils/todoHandler.js";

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
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTodos = todos.filter((todo) => todo.task.toLowerCase().includes(searchQuery.toLowerCase()));

  const handleAddTodo = (newTodo) => {
    addTodo(filteredTodos, newTodo, setTodos, handleSaveData);
  };

  const handleCompleteTodo = (id) => {
    completeTodo(id, filteredTodos, setTodos, handleSaveData);
  };

  const handleDeleteTodo = (id) => {
    deleteTodo(id, filteredTodos, setTodos, handleSaveData);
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
      <Tabs todos={filteredTodos} selectedTab={selectedTab} setSelectedTab={setSelectedTab} />
      <main>
        <SearchInput searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        <ModalAddTodo handleAddTodo={handleAddTodo} />
        <TodoList
          todos={filteredTodos}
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
