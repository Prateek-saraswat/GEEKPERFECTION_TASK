import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function BookDetails() {
  const { bookId } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const { getAuthHeaders, API_BASE_URL, user } = useAuth();

  useEffect(() => {
    fetchBook();
  }, [bookId]);

  const fetchBook = async () => {
    try {
      console.log(user);
      const response = await fetch(`${API_BASE_URL}/bookstore/${bookId}`, {
        headers: getAuthHeaders(),
      });
      const data = await response.json();
      setBook(data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <p>Book not found</p>
        <Link to="/" className="text-blue-600 hover:underline">
          Back to Books
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Link to="/" className="text-blue-600 hover:underline mb-4 inline-block">
        ← Back to Books
      </Link>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="md:flex">
          <div className="md:w-1/3">
            {book.bookImage ? (
              <img
                src={book.bookImage}
                alt={book.bookTitle}
                className="w-full h-64 md:h-full object-cover"
              />
            ) : (
              <div className="w-full h-64 bg-gray-200 flex items-center justify-center">
                No Image
              </div>
            )}
          </div>
          <div className="md:w-2/3 p-6">
            <span className="inline-block bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full mb-2">
              {book.category || "General"}
            </span>
            <h1 className="text-2xl font-bold">{book.bookTitle}</h1>
            <p className="text-gray-600 text-lg">by {book.authorName}</p>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="bg-gray-50 p-3 rounded">
                <p className="text-sm text-gray-500">Language</p>
                <p className="font-medium">{book.language || "N/A"}</p>
              </div>
              <div className="bg-gray-50 p-3 rounded">
                <p className="text-sm text-gray-500">Year</p>
                <p className="font-medium">{book.publicationYear || "N/A"}</p>
              </div>
              <div className="bg-gray-50 p-3 rounded col-span-2">
                <p className="text-sm text-gray-500">ISBN</p>
                <p className="font-medium">{book.ISBN || "N/A"}</p>
              </div>
            </div>

            {book.description && (
              <div className="mt-6">
                <h2 className="font-semibold mb-2">Description</h2>
                <p className="text-gray-600">{book.description}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
