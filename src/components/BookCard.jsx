const BookCard = ({ book, borrowBook, returnBook, deleteBook }) => {
  return (
    <div className="card">
      <span className={`badge ${book.borrowed ? "borrowed" : "available"}`}>
        {book.borrowed ? "Borrowed" : "Available"}
      </span>

      <h3><strong>Title:</strong> {book.title}</h3>
      <p><strong>Author:</strong> {book.author}</p>
      <p><strong>Category:</strong> {book.category}</p>

      {!book.borrowed ? (
        <>
          <button
            className="borrow-btn"
            onClick={() => borrowBook(book.id)}
          >
            Borrow Book
          </button>

          <button
            className="delete-btn"
            onClick={() => deleteBook(book.id)}
          >
            Delete Book
          </button>
        </>
      ) : (
        <button
          className="return-btn"
          onClick={() => returnBook(book.id)}
        >
          Return Book
        </button>
      )}
    </div>
  );
};

export default BookCard;
