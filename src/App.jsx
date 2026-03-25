import "./App.css";
import { Routes, Route } from "react-router-dom";
import Layout from "./pages/Layout";
import Home from "./pages/Home";
import Books from "./pages/Books";
import Book from "./pages/Book";
import Movies from "./pages/Movies";

function App() {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/books" element={<Books />}>
            <Route path=":id" element={<Book />} />
          </Route>
          <Route path="/movies" element={<Movies />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
