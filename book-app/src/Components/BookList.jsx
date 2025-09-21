import React, { useEffect, useState } from "react";
import { getBooks } from "../api/BookAPI";
import BookCard from "./BookCard";
import "../styles/BookList.css";

const BookList = ({ books, onEditClick, onDeleteClick }) => {
  return (
    <div className="book-list">
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          onEditClick={() => onEditClick(book)}
          onDeleteClick={() => onDeleteClick(book.id)}
        />
      ))}
    </div>
  );
};

export default BookList;
