import style from "./Footer.module.css";

const Footer = () => {
  return (
    <footer className={style.footer}>
      <p>
        Made with ❤️ by{" "}
        <a
          href="https://github.com/gozdearici/todolist-reactjs"
          target="_blank"
          rel="noopener noreferrer"
          className={style.author}
        >
          @gozdearici
        </a>
      </p>
    </footer>
  );
};

export default Footer;
