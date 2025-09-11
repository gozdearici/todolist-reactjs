import React from "react";
import style from "./Header.module.css";
import logo from "../../assets/faviconTodolist.svg";

const Header = () => {
  return (
    <>
      <header>
        <div className={style.headerWrapper}>
          <img src={logo} alt="todoList" width="64" height="64" />
          <p className={style.headerTitle}>Todo List</p>
        </div>
      </header>
    </>
  );
};

export default Header;
