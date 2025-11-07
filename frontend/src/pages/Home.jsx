import InfiniteScroll from "react-infinite-scroll-component";
import { useMovies } from "../hooks/useMovies";
import { useNavigate } from "react-router-dom";
import useAuth from "../contexts/useAuth";

export default function Home() {
  const navigate = useNavigate();
  const { movies, setSize, isReachingEnd } = useMovies();
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <div className="flex justify-end mb-4">
        <h1 className="text-2xl font-bold mb-4 mr-auto">🎬 Popular Movies</h1>
        <button
          className="bg-blue-500 text-white p-2 rounded mr-2"
          onClick={() => navigate("/profile")}
        >
          Profile
        </button>
        {user && (
          <button
            className="bg-blue-500 text-white p-2 rounded mr-2"
            onClick={() => navigate("/favorites")}
          >
            Favorites
          </button>
        )}
        <button
          className="bg-blue-500 text-white p-2 rounded"
          onClick={() => (user ? logout() : navigate("/login"))}
        >
          {user ? "Logout" : "Login"}
        </button>
      </div>
      <InfiniteScroll
        dataLength={movies.length}
        next={() => setSize((s) => s + 1)}
        hasMore={!isReachingEnd}
        loader={<p className="text-center text-gray-400 mt-4">Loading...</p>}
      >
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {movies.map((movie, index) => (
            <div
              key={`${movie.id}-${index}`}
              className="bg-gray-800 rounded-lg p-2 hover:scale-105 transition"
            >
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
                className="rounded-lg"
              />
              <p className="text-sm mt-2 font-medium">{movie.title}</p>
            </div>
          ))}
        </div>
      </InfiniteScroll>
    </div>
  );
}
