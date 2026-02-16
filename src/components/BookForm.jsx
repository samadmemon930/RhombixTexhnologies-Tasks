import { useState } from "react";

const BookForm = ({ addBook }) => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();

    if (!title || !author || !category) {
      alert("All fields are required");
      return;
    }

    addBook({
      id: Date.now(),
      title,
      author,
      category,
      borrowed: false,
      borrowedAt: null,
    });

    setTitle("");
    setAuthor("");
    setCategory("");
  };

  return (
    <form className="form" onSubmit={submitHandler}>
      <input
        placeholder="Book Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        placeholder="Author"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="">Select Category</option>
        <option>Web Development</option>
        <option>Programming</option>
        <option>Education</option>
        <option>Fiction</option>
      </select>

      <button>Add Book</button>
    </form>
  );
};

export default BookForm;
