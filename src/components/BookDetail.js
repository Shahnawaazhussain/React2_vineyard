import { useParams, Link } from 'react-router-dom';
import { books } from '../data';

const BookDetail = () => {
  const { id } = useParams();
//   Filter book data based on the URL parameter
  const book = books.find((b) => b.id === parseInt(id));

  if (!book) return <p>Book not found!</p>;

  return (
    <div className="book-detail">
      <h2>{book.title}</h2>
      <p><strong>Author:</strong> {book.author}</p>
      <p>{book.description}</p>
      {book.imageUrl && <img src={book.imageUrl} alt={book.title} />}
      <br />
      <Link className="back-to-list-btn" to="/">
        Back to List
      </Link>
    </div>
  );
};

export default BookDetail;