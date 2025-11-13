import { useParams, Link } from 'react-router-dom';
import booksData from '../data/books.json';

const BookDetails = () => {
  const { id } = useParams<{ id: string }>();
  const book = booksData.find((b) => b.id === Number(id));

  if (!book) return <p>Книга не найдена</p>;

  return (
    <div>
      <Link to="/">← Назад</Link>
      <h2>{book.title}</h2>
      <p>
        <strong>Автор:</strong> {book.author}
      </p>
      <p>
        <strong>Год:</strong> {book.year}
      </p>
      <p>
        <strong>Жанр:</strong> {book.genre}
      </p>
      <p>{book.description}</p>
    </div>
  );
};

export default BookDetails;
