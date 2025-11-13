import { useEffect, useState } from 'react';
import booksData from '../data/books.json';
import type { Book } from '../types/Book';
import BookCard from '../components/BookCard';
import { toggleFavorite } from '../utils/ToggleFavorite';

const Favorites = () => {
  const [favorites, setFavorites] = useState<number[]>(() => {
    const saved = localStorage.getItem('favorites');
    return saved ? JSON.parse(saved) : [];
  });
  const [books, setBooks] = useState<Book[]>([]);

  useEffect(() => {
    const favBooks = booksData.filter((b) => favorites.includes(b.id));
    setBooks(favBooks);
  }, [favorites]);

  const handleFavoriteToggle = (id: number) => {
    toggleFavorite(setFavorites, id);
  };

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  return (
    <div>
      <h1>Избранные книги</h1>
      {books.length === 0 && <p>Нет избранных книг.</p>}
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          isFavorite={favorites.includes(book.id)}
          onFavoriteToggle={handleFavoriteToggle}
        />
      ))}
    </div>
  );
};

export default Favorites;
