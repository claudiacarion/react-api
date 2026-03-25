import { NavLink } from "react-router-dom";
import styles from "./book-summary.module.css";

const BookSummary = ({ id, attributes, showCard }) => {
  return (
    <>
      {showCard && (
        <div className={styles.bookCard}>
          <NavLink to={`/books/${id}`} className={styles.bookLink}>
            <h3>{attributes.title}</h3>
          </NavLink>
        </div>
      )}
    </>
  );
};

export default BookSummary;
