import { useParams } from "react-router-dom";
import styles from "./book.module.css";
import useFetch from "../../hooks/useFetch";

const Book = () => {
  const { id } = useParams();
  const bookData = useFetch(id);

  return (
    <>
      {bookData && (
        <div className={styles.bookSummary}>
          <img src={bookData.attributes.cover} height={300} />
          <h4>{bookData.attributes.title}</h4>
          <p>{bookData.attributes.summary}</p>
        </div>
      )}
    </>
  );
};

export default Book;
