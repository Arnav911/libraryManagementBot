import React from 'react';
import BookCard from './BookCard';
import '../styles/ResultsList.css';

function ResultsList({ results }) {
  if (results.length === 0) {
    return (
      <div className="no-results">
        <p>No books found. Try a different search.</p>
      </div>
    );
  }

  return (
    <div className="results-container">
      <div className="results-header">
        <h2>Results</h2>
        <span className="result-count">{results.length} books found</span>
      </div>

      <div className="results-grid">
        {results.map((book, index) => (
          <BookCard key={book.id || index} book={book} />
        ))}
      </div>
    </div>
  );
}

export default ResultsList;
