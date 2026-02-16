import BookCard from "./BookCard";

const BookList = ({ books, borrowBook, returnBook, deleteBook }) => {
  return (
    <div className="grid">
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          borrowBook={borrowBook}
          returnBook={returnBook}
          deleteBook={deleteBook}
        />
      ))}
    </div>
  );
};

export default BookList;
