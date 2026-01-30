import styles from "./NavBar.module.css";

function NavBar() {
  return (
    <header className={styles.NavBar}>
      <div className={styles.LeftSide}>
        <div className={styles.LogoContainer}>
          <img src="/icons/book-bookmark-1.svg" alt="icon" />
          <span className={styles.LogoName}>Bookshop</span>
        </div>

        <div className={styles.Divider}></div>

        <nav className={styles.Links}>
          <a href="#" className={styles.Active}>
            Home
          </a>
          <a href="#">Books</a>
          <a href="#">About us</a>
        </nav>
      </div>

      <div className={styles.Btns}>
        <button className={styles.Login}>Log in</button>
        <button className={styles.SignUp}>Sign Up</button>
      </div>
    </header>
  );
}

export default NavBar;
