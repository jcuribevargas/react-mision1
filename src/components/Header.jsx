import styles from "./Header.module.css";
import Navbar from "./Navbar";

export const Header = () => {
  return (
    <>
      <header className={styles.header}>
        <h1 className={styles.h1}> JONATHAN FULL HD</h1>
        <Navbar />
      </header>
    </>
  );
};
