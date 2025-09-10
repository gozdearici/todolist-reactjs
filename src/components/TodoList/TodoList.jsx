import React from "react";
import style from "./TodoList.module.css";
import TodoCard from "../TodoCard/TodoCard";

const TodoList = (props) => {
  const { todos, selectedTab } = props;
  const filterTodoList =
    selectedTab === "All"
      ? todos
      : selectedTab === "Completed"
      ? todos?.filter((val) => val.isCompleted)
      : todos?.filter((val) => !val.isCompleted);

  return (
    <>
      <ul className={style.todoListContainer}>
        {filterTodoList?.map((todo, todoIndex) => {
          return <TodoCard todo={todo} key={todoIndex} todoIndex={todoIndex} {...props} />;
        })}
      </ul>
    </>
  );
};

export default TodoList;
