
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function BookList() {
  const [books, setBooks] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("books")) || [];
    setBooks(data);
  }, []);

  const deleteBook = (id) => {
    const updated = books.filter(b => b.id !== id);
    localStorage.setItem("books", JSON.stringify(updated));
    setBooks(updated);
  };

  return (
    <div>
      <h2>Book Inventory</h2>
      <button onClick={() => navigate("/add")}>Add Book</button>
      <table border="1">
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.map(book => (
            <tr key={book.id}>
              <td onClick={() => navigate(`/book/${book.id}`)}>{book.title}</td>
              <td>{book.author}</td>
              <td>
                <button onClick={() => navigate(`/edit/${book.id}`)}>Edit</button>
                <button onClick={() => deleteBook(book.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default BookList;
