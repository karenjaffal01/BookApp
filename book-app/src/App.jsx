import React, { useState, useEffect } from "react";
import Navbar from "./Components/Navbar";
import BookForm from "./Components/BookForm";
import BookList from "./Components/BookList";
import { createBook, deleteBook, getBooks, updateBook } from "./api/BookAPI";

function App() {
  const [showForm, setShowForm] = useState(false);
  const [books, setBooks] = useState([]);
  const [bookToEdit, setBookToEdit] = useState(null);

  const fetchBooks = () => {
    getBooks()
      .then((res) => setBooks(res.data))
      .catch((err) => console.error("Error fetching books:", err));
  };

  useEffect(() => {
    fetchBooks();
  }, []);
  const handleBookSubmit = (data) => {
    const mappedData = {
      id: data.id || undefined,
      title: data.title || "",
      author: data.author || "",
      description: data.description || "",
      category: data.category || "",
      publishedDate: data.publishedDate
        ? new Date(data.publishedDate).toISOString()
        : new Date().toISOString(),
      stock: Number(data.stock) || 0,
    };

    if (mappedData.id) {
      updateBook(mappedData.id, mappedData)
        .then(() => {
          fetchBooks();
          setShowForm(false);
          setBookToEdit(null);
        })
        .catch((err) => console.error("Error updating book:", err));
    } else {
      createBook(mappedData)
        .then((res) => {
          if (res.status === 201) {
            fetchBooks();
            setShowForm(false);
          }
        })
        .catch((err) => console.error("Error adding book:", err));
    }
  };

  const onEditClick = (book) => {
    setBookToEdit(book);
    setShowForm(true);
  };

  const onDeleteClick = (id) => {
    deleteBook(id).then((response) => {
      fetchBooks();
    });
  };

  return (
    <div>
      <Navbar onAddClick={() => setShowForm(true)} />
      {showForm && (
        <BookForm
          onClose={() => {
            setShowForm(false);
            setBookToEdit(null);
          }}
          onSubmit={handleBookSubmit}
          book={bookToEdit}
        />
      )}
      <BookList
        books={books}
        onEditClick={onEditClick}
        onDeleteClick={onDeleteClick}
      />
    </div>
  );
}

export default App;
