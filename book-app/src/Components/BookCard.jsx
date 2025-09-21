import React from "react";
import "../styles/BookCard.css";

const BookCard = ({ book, onEditClick, onDeleteClick }) => {
  return (
    <div className="book-card">
      <div className="book-header">
        <h3>{book.title}</h3>
        <span className="book-category">
          {book.category || "Uncategorized"}
        </span>
      </div>
      <p className="book-author">By: {book.author}</p>
      {book.description && (
        <p className="book-description">{book.description}</p>
      )}
      <div className="book-footer">
        <span>
          Published: {new Date(book.publishedDate).toLocaleDateString()}
        </span>
        <span>Stock: {book.stock}</span>
      </div>

      <div className="book-actions">
        <button className="edit-btn" onClick={onEditClick}>
          Edit
        </button>
        <button className="delete-btn" onClick={onDeleteClick}>
          Delete
        </button>
      </div>
    </div>
  );
};

export default BookCard;
