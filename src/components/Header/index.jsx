import styles from "./header.module.css";
import Navigation from '../Navigation';

const Header = () => {
  return (
    <header className={styles.header}>
    <img src="/logo.png" height={60}></img>
      <h2 className={styles.pageTitle}>World of Harry Potter</h2>
      <Navigation />
    </header>
  );
};

export default Header;
