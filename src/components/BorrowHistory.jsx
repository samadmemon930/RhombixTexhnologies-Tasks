const BorrowHistory = ({ history }) => {
  return (
    <div className="history">
      <h2>📜 Borrow History</h2>

      {history.length === 0 && <p>No history yet.</p>}

      {history.map((item, index) => (
        <div key={index} className="history-item">
          <p><strong>Title:</strong> {item.title}</p>
          <p><strong>Author:</strong> {item.author}</p>
          <p><strong>Category:</strong> {item.category}</p>
          <p>
            <strong>Borrowed:</strong>{" "}
            {new Date(item.borrowedAt).toLocaleString()}
          </p>
          <p>
            <strong>Returned:</strong>{" "}
            {new Date(item.returnedAt).toLocaleString()}
          </p>
        </div>
      ))}
    </div>
  );
};

export default BorrowHistory;
