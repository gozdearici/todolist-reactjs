import React, { useRef, useEffect } from "react";
import { useModal } from "../../customHooks/useModal";
import TodoInput from "../TodoInput/TodoInput";
import style from "./ModalAddTodo.module.css";

const ModalAddTodo = ({ handleAddTodo }) => {
  const { isOpen, togglePopup } = useModal();

  const wrapperRef = useRef(null);

  useEffect(() => {
    if (isOpen && wrapperRef.current) {
      wrapperRef.current.focus();
    }
  }, [isOpen]);

  const handleKeyDown = (event) => {
    if (event.key === "Escape") {
      togglePopup();
    }
  };

  return (
    <>
      <div className={style.addTodoWrapper}>
        {!isOpen && (
          <button onClick={togglePopup} className={style.addTodoButton}>
            Add New Todo
          </button>
        )}
        {isOpen && (
          <div onClick={togglePopup}>
            <div
              className={style.popUpWrapper}
              ref={wrapperRef}
              onClick={(event) => event.stopPropagation()}
              onKeyDown={handleKeyDown}
              tabIndex={0}
            >
              <TodoInput handleAddTodo={handleAddTodo} />
              <button onClick={togglePopup} className={style.closeModalButton}>
                x
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default ModalAddTodo;
