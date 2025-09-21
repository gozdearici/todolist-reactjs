import style from "./SearchInput.module.css";

const SearchInput = ({ setSearchQuery, searchQuery }) => {
  const handleSearchQuery = (event) => {
    setSearchQuery(event.target.value);
  };

  return (
    <div className={style.inputWrapper}>
      <input
        className={style.inputElement}
        type="text"
        value={searchQuery}
        placeholder="You can search your todos here..."
        onChange={handleSearchQuery}
      />
    </div>
  );
};

export default SearchInput;
