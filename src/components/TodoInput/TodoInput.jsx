import { useState } from "react";
import style from "./TodoInput.module.css";

const TodoInput = ({ handleAddTodo }) => {
  const [textValue, setTextValue] = useState("");

  const handleTextValue = (event) => {
    setTextValue(event.target.value);
  };

  const handleSubmit = () => {
    if (!textValue.trim()) return; // boş eklemeyi engelle
    handleAddTodo(textValue);
    setTextValue("");
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      handleSubmit();
    }
  };

  return (
    <div className={style.inputWrapper}>
      <input
        className={style.inputElement}
        type="text"
        placeholder="What's your plan?"
        name="todo"
        value={textValue}
        onChange={handleTextValue}
        onKeyDown={handleKeyDown}
      />
      <button onClick={handleSubmit} className={style.submitButton}>
        +
      </button>
    </div>
  );
};

export default TodoInput;
