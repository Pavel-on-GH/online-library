import { Link } from 'react-router-dom';
import type { Book } from '../types/Book';

interface BookCardProps {
  book: Book;
  isFavorite: boolean;
  onFavoriteToggle: (id: number) => void;
}

const BookCard = ({ book, isFavorite, onFavoriteToggle }: BookCardProps) => (
  <div style={{ border: '1px solid gray', margin: '10px', padding: '10px' }}>
    <h3>{book.title}</h3>
    <p>
      {book.author} ({book.year})
    </p>
    <p>
      <i>{book.genre}</i>
    </p>
    <button onClick={() => onFavoriteToggle(book.id)}>
      {isFavorite ? 'Удалить из избранного' : 'В избранное'}
    </button>
    <br />
    <Link to={`/book/${book.id}`}>Подробнее</Link>
  </div>
);

export default BookCard;
