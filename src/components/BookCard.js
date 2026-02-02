import React from 'react';
import '../styles/BookCard.css';

function BookCard({ book }) {
  const {
    title = 'Unknown Title',
    author = 'Unknown Author',
    isbn = '',
    year = '',
    description = '',
    availability = false,
    copies = 0
  } = book;

  return (
    <div className="book-card">
      <div className="book-header">
        <h3 className="book-title">{title}</h3>
        <span className={`availability-badge ${availability ? 'available' : 'unavailable'}`}>
          {availability ? '✓ Available' : '✗ Unavailable'}
        </span>
      </div>

      <div className="book-meta">
        <p className="book-author">{author}</p>
        {year && <p className="book-year">{year}</p>}
      </div>

      {isbn && (
        <div className="book-isbn">
          <small>ISBN: {isbn}</small>
        </div>
      )}

      {description && (
        <p className="book-description">{description}</p>
      )}

      <div className="book-footer">
        <span className="copies-info">{copies} copies available</span>
        <button className="book-action-btn">View Details</button>
      </div>
    </div>
  );
}

export default BookCard;
