import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchMovies = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(
        "http://localhost:3001/api/movies/popular?language=en-US&page=1"
      );
      const data = await response.json();
      console.log("API Response:", data);
      setMovies(data.results || []);
    } catch (err) {
      console.error("Error fetching movies:", err);
      setError("Failed to fetch movies");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">熱門電影</h1>

      <button
        onClick={fetchMovies}
        disabled={loading}
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mb-4"
      >
        {loading ? "載入中..." : "重新載入"}
      </button>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {movies.map((movie) => (
          <div
            key={movie.id}
            className="bg-white rounded-lg shadow-md overflow-hidden"
          >
            {movie.poster_path && (
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
                className="w-full h-64 object-cover"
              />
            )}
            <div className="p-4">
              <h3 className="font-bold text-lg mb-2">{movie.title}</h3>
              <p className="text-gray-600 text-sm mb-2">{movie.release_date}</p>
              <p className="text-gray-700 text-sm line-clamp-3">
                {movie.overview}
              </p>
              <div className="mt-2">
                <span className="bg-yellow-100 text-yellow-800 text-xs font-medium px-2.5 py-0.5 rounded">
                  ⭐ {movie.vote_average}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {movies.length === 0 && !loading && !error && (
        <div className="text-center text-gray-500 mt-8">沒有找到電影資料</div>
      )}
    </div>
  );
}

export default App;
