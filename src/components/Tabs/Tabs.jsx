import style from "./Tabs.module.css";

const Tabs = ({ todos, selectedTab, setSelectedTab }) => {
  const tabs = ["All", "Active", "Completed"];
  const todosCount = todos?.length;

  return (
    <>
      <nav className={style.navTabs}>
        {tabs.map((tab, index) => {
          const numberOfTasks =
            tab === "All"
              ? todosCount
              : tab === "Active"
              ? todos?.filter((todo) => !todo.isCompleted).length
              : todos?.filter((todo) => todo.isCompleted).length;

          return (
            <button
              className={`${style.navItem} ${tab === selectedTab ? "tabSelected" : " "}`}
              key={index}
              onClick={() => setSelectedTab(tab)}
            >
              {tab} <span>({numberOfTasks})</span>
            </button>
          );
        })}
      </nav>
      <hr />
    </>
  );
};

export default Tabs;
