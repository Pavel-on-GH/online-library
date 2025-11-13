import { useState, useEffect } from 'react';
import booksData from '../data/books.json';
import type { Book } from '../types/Book';
import BookCard from '../components/BookCard';
import SearchBar from '../components/SearchBar';
import GenreFilter from '../components/GenreFilter';
import { toggleFavorite } from '../utils/ToggleFavorite';

const Catalog = () => {
  const [books] = useState<Book[]>(booksData);
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('');
  const [favorites, setFavorites] = useState<number[]>(() => {
    const saved = localStorage.getItem('favorites');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  const handleFavoriteToggle = (id: number) => {
    toggleFavorite(setFavorites, id);
  };

  const filteredBooks = books.filter(
    (b) =>
      (b.title.toLowerCase().includes(search.toLowerCase()) ||
        b.author.toLowerCase().includes(search.toLowerCase())) &&
      (genre ? b.genre === genre : true),
  );

  return (
    <div>
      <h1>Каталог книг</h1>
      <SearchBar value={search} onChange={setSearch} />
      <GenreFilter
        genres={[...new Set(books.map((b) => b.genre))]}
        selected={genre}
        onChange={setGenre}
      />
      <div>
        {filteredBooks.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            isFavorite={favorites.includes(book.id)}
            onFavoriteToggle={handleFavoriteToggle}
          />
        ))}
      </div>
    </div>
  );
};

export default Catalog;
