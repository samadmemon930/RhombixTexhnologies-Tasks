const CategoryFilter = ({ books, category, setCategory }) => {
  const categories = books.length
    ? ["All", ...new Set(books.map((book) => book.category))]
    : ["All"];

  return (
    <select
      className="filter"
      value={category}
      onChange={(e) => setCategory(e.target.value)}
    >
      {categories.map((cat, index) => (
        <option key={index} value={cat}>
          {cat === "All" ? "All Categories" : cat}
        </option>
      ))}
    </select>
  );
};

export default CategoryFilter;
