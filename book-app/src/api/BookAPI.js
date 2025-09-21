import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5020/api/Books",
  headers: { "Content-Type": "application/json" },
});

export const getBooks = () => API.get();
export const createBook = (book) => API.post("/", book);

export const deleteBook = (id) => API.delete(`/${id}`);
export const updateBook = (id, book) => API.put(`/${id}`, book);
