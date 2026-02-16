import React, { useEffect, useState } from "react";
import BookForm from "./components/BookForm";
import BookList from "./components/BookList";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
import BorrowHistory from "./components/BorrowHistory";

const App = () => {
  const [books, setBooks] = useState(() =>
    JSON.parse(localStorage.getItem("books")) || []
  );

  const [history, setHistory] = useState(() =>
    JSON.parse(localStorage.getItem("history")) || []
  );

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  /* ---------- LocalStorage ---------- */
  useEffect(() => {
    localStorage.setItem("books", JSON.stringify(books));
  }, [books]);

  useEffect(() => {
    localStorage.setItem("history", JSON.stringify(history));
  }, [history]);

  /* ---------- Add Book ---------- */
  const addBook = (book) => {
    setBooks([...books, book]);
  };

  /* ---------- Borrow ---------- */
  const borrowBook = (id) => {
    setBooks(
      books.map((book) =>
        book.id === id
          ? {
              ...book,
              borrowed: true,
              borrowedAt: new Date().toISOString(),
            }
          : book
      )
    );
  };

  /* ---------- Return ---------- */
  const returnBook = (id) => {
    const book = books.find((b) => b.id === id);

    setHistory([
      ...history,
      {
        ...book,
        returnedAt: new Date().toISOString(),
      },
    ]);

    setBooks(
      books.map((book) =>
        book.id === id
          ? { ...book, borrowed: false, borrowedAt: null }
          : book
      )
    );
  };

  /* ---------- Delete ---------- */
  const deleteBook = (id) => {
    if (window.confirm("Are you sure you want to delete this book?")) {
      setBooks(books.filter((book) => book.id !== id));
    }
  };

  /* ---------- SEARCH + CATEGORY ---------- */
  const filteredBooks = books.filter((book) => {
    const matchSearch =
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase());

    const matchCategory =
      category === "All" || book.category === category;

    return matchSearch && matchCategory;
  });

  return (
    <div className="container">
      <h1>📚 My Personal Book Library</h1>

      <BookForm addBook={addBook} />

      <div className="top-bar">
        <SearchBar search={search} setSearch={setSearch} />
        <CategoryFilter
          books={books}
          category={category}
          setCategory={setCategory}
        />
      </div>

      <BookList
        books={filteredBooks}
        borrowBook={borrowBook}
        returnBook={returnBook}
        deleteBook={deleteBook}
      />

      <BorrowHistory history={history} />
    </div>
  );
};

export default App;
