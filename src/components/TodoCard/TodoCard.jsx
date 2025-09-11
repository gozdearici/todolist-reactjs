import React from "react";
import style from "./TodoCard.module.css";

const TodoCard = (props) => {
  const { handleDeleteTodo, handleCompleteTodo, todoIndex, todo } = props;
  const now = new Date();

  return (
    <li
      className={`${style.todoListItem} ${
        todo.isCompleted ? `${style.completedTask} ${style.completedTaskBackground}` : ""
      }`}
      key={todoIndex}
    >
      <div className={style.todoListHeader}>
        <p className={`${style.todoListTaskNumber} ${todo.isCompleted ? style.completedTask : ""}`}>
          Todo {todoIndex + 1}
        </p>
        <div className={style.todoEditIcons}>
          <button
            className={`${style.todoEditButton} ${todo.isCompleted ? style.completedTask : ""}`}
            onClick={() => handleCompleteTodo(todoIndex)}
          >
            {todo.isCompleted ? <i class="fa-solid fa-circle-xmark"></i> : <i className="fa-solid fa-circle-check"></i>}
          </button>
          <button
            className={`${style.todoEditButton} ${todo.isCompleted ? style.completedTask : ""}`}
            onClick={() => handleDeleteTodo(todoIndex)}
          >
            <i className="fa-solid fa-trash"></i>
          </button>
        </div>
      </div>

      <p className={`${style.todoListText} ${todo.isCompleted ? style.textUnderline : ""}`}>{todo.task}</p>
      <div className={style.todoListDates}>
        <p className={`${style.todoListCreatedDate} ${todo.isCompleted ? style.completedTask : ""}`}>
          <span className={style.todoListCompletedDateHeader}>PS: </span>
          {todo.createdAt}
        </p>
        <p className={`${style.todoListCompletedDate} ${todo.isCompleted ? style.completedTask : ""}`}>
          <span className={style.todoListCompletedDateHeader}>PF: </span>
          {todo.completedAt < now.toLocaleString() ? todo.completedAt : "Not completed yet"}
        </p>
      </div>
    </li>
  );
};

export default TodoCard;
