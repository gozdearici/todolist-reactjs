import React from "react";
import style from "./TodoCard.module.css";

const TodoCard = (props) => {
  const { handleDeleteTodo, handleCompleteTodo, todoIndex, todo } = props;

  return (
    <li
      className={style.todoListItem}
      key={todoIndex}
      style={todo.isCompleted ? { textDecoration: "line-through" } : {}}
    >
      {todo.task}
      <div className={style.todoEditIcons}>
        <button onClick={() => handleCompleteTodo(todoIndex)}>
          <i className="fa-solid fa-circle-check"></i>
        </button>
        <button onClick={() => handleDeleteTodo(todoIndex)}>
          <i className="fa-solid fa-trash"></i>
        </button>
      </div>
    </li>
  );
};

export default TodoCard;
