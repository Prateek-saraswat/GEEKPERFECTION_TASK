import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Books() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const { getAuthHeaders, API_BASE_URL } = useAuth();

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/bookstore`, {
        headers: getAuthHeaders()
      });
      const data = await response.json();
      console.log("books", data);
      
      if (Array.isArray(data)) {
        setBooks(data);
      } else if (data.books) {
        setBooks(data.books);
      } else if (data.data) {
        setBooks(data.data);
      } else {
        setBooks([]);
      }
    } catch (err) {
      console.log('Error fetching books:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl">Loading.</div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Library Books</h1>
        <Link to="/add-book" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Add Book
        </Link>
      </div>
      
      {books.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <p className="text-gray-500">No books found. Add your first book!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {books.map((book) => (
            <Link
              key={book._id || book.id}
              to={`/book/${book._id || book.id}`}
              className="bg-white rounded-lg shadow overflow-hidden hover:shadow-lg"
            >
              <div className="h-48 bg-gray-200">
                {book.bookImage ? (
                  <img
                    src={book.bookImage}
                    alt={book.bookTitle}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    No Image
                  </div>
                )}
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-lg">{book.bookTitle}</h3>
                <p className="text-gray-600 text-sm">by {book.authorName}</p>
                <div className="flex justify-between mt-2 text-sm text-gray-500">
                  <span>{book.language || 'English'}</span>
                  <span>{book.publicationYear || 'N/A'}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
