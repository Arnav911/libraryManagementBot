import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

/**
 * Search for books using the bot service
 * @param {string} query - The search query
 * @param {number} topK - Number of top results to return (default: 10)
 * @returns {Promise<Array>} Array of book objects
 */
export const searchBooks = async (query, topK = 10) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/search`, {
      params: {
        query,
        topK
      },
      timeout: 5000
    });

    return response.data.results || response.data || [];
  } catch (error) {
    console.error('Bot service search error:', error);
    
    // Return empty array if API is not available
    if (error.response?.status === 404 || error.code === 'ECONNREFUSED') {
      console.warn('Bot API not available. Using mock data.');
      return getMockResults(query);
    }
    
    throw error;
  }
};

/**
 * Mock data for development/demo purposes
 */
function getMockResults(query) {
  const mockBooks = [
    {
      id: 1,
      title: 'The Great Gatsby',
      author: 'F. Scott Fitzgerald',
      isbn: '978-0743273565',
      year: 1925,
      description: 'A classic American novel set in the Jazz Age.',
      availability: true,
      copies: 3
    },
    {
      id: 2,
      title: 'To Kill a Mockingbird',
      author: 'Harper Lee',
      isbn: '978-0061120084',
      year: 1960,
      description: 'A gripping tale of racial injustice and childhood innocence.',
      availability: true,
      copies: 2
    },
    {
      id: 3,
      title: '1984',
      author: 'George Orwell',
      isbn: '978-0451524935',
      year: 1949,
      description: 'A dystopian social science fiction novel.',
      availability: false,
      copies: 0
    },
    {
      id: 4,
      title: 'Pride and Prejudice',
      author: 'Jane Austen',
      isbn: '978-0141439518',
      year: 1813,
      description: 'A romantic novel of manners and marriage.',
      availability: true,
      copies: 4
    },
    {
      id: 5,
      title: 'The Catcher in the Rye',
      author: 'J.D. Salinger',
      isbn: '978-0316769174',
      year: 1951,
      description: 'A controversial coming-of-age novel.',
      availability: true,
      copies: 1
    }
  ];

  // Filter mock results based on query
  if (!query) return mockBooks;

  const lowerQuery = query.toLowerCase();
  return mockBooks.filter(book =>
    book.title.toLowerCase().includes(lowerQuery) ||
    book.author.toLowerCase().includes(lowerQuery) ||
    book.isbn.includes(query)
  );
}

/**
 * Get detailed information about a specific book
 * @param {string} bookId - The ID of the book
 * @returns {Promise<Object>} Book details
 */
export const getBookDetails = async (bookId) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/books/${bookId}`, {
      timeout: 5000
    });

    return response.data;
  } catch (error) {
    console.error('Error fetching book details:', error);
    throw error;
  }
};
