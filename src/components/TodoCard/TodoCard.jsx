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
      <div className={style.todoEditIcons}>
        <button className={style.todoEditButton} onClick={() => handleCompleteTodo(todoIndex)}>
          {todo.isCompleted ? <i class="fa-solid fa-circle-xmark"></i> : <i className="fa-solid fa-circle-check"></i>}
        </button>
        <button className={style.todoEditButton} onClick={() => handleDeleteTodo(todoIndex)}>
          <i className="fa-solid fa-trash"></i>
        </button>
      </div>
      <p className={style.todoListText}>{todo.task}</p>
    </li>
  );
};

export default TodoCard;
