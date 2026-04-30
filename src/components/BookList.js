import { Link } from 'react-router-dom';
import { books } from '../data';

const BookList = () => {
  return (
    <div className="book-list">
      {books.map((book) => (
        <div key={book.id} className="book-item">
          <h3>{book.title}</h3>
          {/* Challenge: Read More button */}
          <Link to={`/books/${book.id}`}>
            <button className="read-more-btn">Read More</button>
          </Link>
        </div>
      ))}
    </div>
  );
};

export default BookList;