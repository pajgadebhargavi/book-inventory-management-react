
import React from "react";
import { useParams, useNavigate } from "react-router-dom";

function BookDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const books = JSON.parse(localStorage.getItem("books")) || [];
  const book = books.find(b => b.id === parseInt(id));

  if (!book) return <p>Book not found</p>;

  return (
    <div>
      <h2>{book.title}</h2>
      <p><b>Author:</b> {book.author}</p>
      <p><b>Publisher:</b> {book.publisher}</p>
      <p><b>Published Date:</b> {book.date}</p>
      <p><b>Overview:</b> {book.overview}</p>
      <button onClick={() => navigate("/")}>Back</button>
    </div>
  );
}

export default BookDetails;
