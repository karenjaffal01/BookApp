import React from "react";
import "../styles/Navbar.css";
const Navbar = ({ onAddClick }) => {
  return (
    <nav className="navbar">
      <h1 className="navbar-title">Books</h1>
      <button className="add-button" onClick={onAddClick}>
        Add Book
      </button>
    </nav>
  );
};

export default Navbar;
