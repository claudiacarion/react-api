import { NavLink } from "react-router-dom";
import styles from "./navigation.module.css"

const Navigation = () => {
  return (
    <nav className={styles.navigation}>
      <NavLink className={styles.navItem} to="/">Home</NavLink>
      <NavLink className={styles.navItem} to="/books">Books</NavLink>
      <NavLink className={styles.navItem} to="/movies">Movies</NavLink>
    </nav>
  )
}

export default Navigation