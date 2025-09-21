import React from "react";
import { useForm } from "react-hook-form";
import { useEffect } from "react";
import "../styles/BookForm.css";

const BookForm = ({ onClose, onSubmit, book }) => {
  const { register, handleSubmit, reset } = useForm();

  useEffect(() => {
    if (book) {
      reset({
        title: book.title,
        author: book.author,
        description: book.description,
        category: book.category,
        publishedDate: book.publishedDate?.slice(0, 10),
        stock: book.stock,
      });
    }
  }, [book, reset]);

  const handleFormSubmit = (data) => {
    onSubmit({ ...book, ...data });
    reset();
    onClose();
  };
  return (
    <div className="form-overlay">
      <div className="book-form-container">
        <h2>Add / Edit Book</h2>
        <form onSubmit={handleSubmit(handleFormSubmit)}>
          <label>Title:</label>
          <input
            type="text"
            placeholder="Book title"
            {...register("title", { required: true })}
          />

          <label>Author:</label>
          <input
            type="text"
            placeholder="Author name"
            {...register("author", { required: true })}
          />

          <label>Description:</label>
          <textarea
            rows={4}
            placeholder="Short description"
            {...register("description")}
          />

          <label>Category:</label>
          <input type="text" placeholder="Category" {...register("category")} />

          <label>Published Date:</label>
          <input type="date" {...register("publishedDate")} />

          <label>Stock:</label>
          <input
            type="number"
            placeholder="Number of books"
            {...register("stock", { min: 0 })}
          />

          <div className="form-buttons">
            <button type="submit">Save</button>
            <button type="button" className="close-btn" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookForm;
