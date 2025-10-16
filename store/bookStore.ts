import { create } from "zustand";
import api from "@/lib/axios";

export interface Book {
  id: number;
  title: string;
  author: string;
  publishYear: number;
  description: string;
}

interface BookStore {
  books: Book[];
  loading: boolean;
  fetchBooks: () => Promise<void>;
  addBook: (book: Omit<Book, "id">) => Promise<void>;
  updateBook: (id: number, book: Omit<Book, "id">) => Promise<void>;
  deleteBook: (id: number) => Promise<void>;
}

export const useBookStore = create<BookStore>((set, get) => ({
  books: [],
  loading: false,

  fetchBooks: async () => {
    set({ loading: true });
    try {
      const res = await api.get("/books");
      set({ books: res.data });
    } catch (err) {
      console.error("Error fetching books:", err);
    } finally {
      set({ loading: false });
    }
  },

  addBook: async (book) => {
    try {
      await api.post("/books", book);
      await get().fetchBooks();
    } catch (err) {
      console.error("Error adding book:", err);
    }
  },

  updateBook: async (id, book) => {
    try {
      await api.put(`/books/${id}`, book);
      await get().fetchBooks();
    } catch (err) {
      console.error("Error updating book:", err);
    }
  },

  deleteBook: async (id) => {
    try {
      await api.delete(`/books/${id}`);
      await get().fetchBooks();
    } catch (err) {
      console.error("Error deleting book:", err);
    }
  },
}));
