import React from "react";
import style from "./TodoCard.module.css";

const TodoCard = (props) => {
  const { handleDeleteTodo, handleCompleteTodo, todoIndex, todo } = props;
  const completedDate = todo.completedAt !== "Not completed yet" ? new Date(todo.completedAt) : null;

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
            onClick={() => handleCompleteTodo(todo.id)}
          >
            {todo.isCompleted ? (
              <i className="fa-solid fa-circle-xmark"></i>
            ) : (
              <i className="fa-solid fa-circle-check"></i>
            )}
          </button>
          <button
            className={`${style.todoEditButton} ${todo.isCompleted ? style.completedTask : ""}`}
            onClick={() => handleDeleteTodo(todo.id)}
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
          {completedDate ? completedDate.toLocaleString() : "Not completed yet"}
        </p>
      </div>
    </li>
  );
};

export default TodoCard;
