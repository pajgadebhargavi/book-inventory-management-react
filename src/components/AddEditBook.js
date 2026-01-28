
import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

function AddEditBook() {
  const [form, setForm] = useState({
    title: "",
    author: "",
    publisher: "",
    date: "",
    overview: "",
    email: "",
    age: ""
  });

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      const books = JSON.parse(localStorage.getItem("books")) || [];
      const book = books.find(b => b.id === parseInt(id));
      if (book) setForm(book);
    }
  }, [id]);

  const validate = () => {
    if (!form.title || !form.author) return false;
    if (!/^[^@]+@[^@]+\.[^@]+$/.test(form.email)) return false;
    if (isNaN(form.age)) return false;
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      alert("Validation failed");
      return;
    }

    const books = JSON.parse(localStorage.getItem("books")) || [];
    if (id) {
      const updated = books.map(b => b.id === parseInt(id) ? form : b);
      localStorage.setItem("books", JSON.stringify(updated));
    } else {
      form.id = Date.now();
      books.push(form);
      localStorage.setItem("books", JSON.stringify(books));
    }
    navigate("/");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Title" value={form.title} onChange={e => setForm({...form, title: e.target.value})} />
      <input placeholder="Author" value={form.author} onChange={e => setForm({...form, author: e.target.value})} />
      <input placeholder="Publisher" value={form.publisher} onChange={e => setForm({...form, publisher: e.target.value})} />
      <input placeholder="Published Date" value={form.date} onChange={e => setForm({...form, date: e.target.value})} />
      <input placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
      <input placeholder="Age" value={form.age} onChange={e => setForm({...form, age: e.target.value})} />
      <textarea placeholder="Overview" value={form.overview} onChange={e => setForm({...form, overview: e.target.value})} />
      <button type="submit">Save</button>
    </form>
  );
}

export default AddEditBook;
