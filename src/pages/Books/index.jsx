import BookSummary from "../../components/BookSummary";
import { Outlet, useMatch } from "react-router-dom";
import styles from "./books.module.css"
import useFetch from '../../hooks/useFetch';

const Books = () => {
  const isParentPage = useMatch("/books") ? true : false;

  const books = useFetch()

  return (
    <div className={styles.books}>
      <h3>Books</h3>
      {books && (
        <div className={styles.booksWrapper}>
          {books.map((book, index) => (
            <BookSummary key={index} {...book} showCard={isParentPage} />
          ))}
        </div>
      )}
      <Outlet />
    </div>
  );
};

export default Books;
