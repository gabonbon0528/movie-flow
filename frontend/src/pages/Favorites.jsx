import { fetcher, poster, useSWR, useSWRMutation } from "../lib/swr";

const API_BASE = "http://localhost:3001/api";

export default function Favorites() {
  const { data: favorites, mutate } = useSWR("/favorites", fetcher);

  const { trigger: addFavorite } = useSWRMutation("/favorites", poster);

  const { trigger: removeFavorite } = useSWRMutation(
    "/favorites",
    async (url, { arg }) => {
      const response = await fetch(`${API_BASE}${url}/${arg.movieId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      if (!response.ok) throw new Error("Failed to remove favorite");
      return response.json();
    }
  );

  const handleAdd = async () => {
    await addFavorite({ movieId: 1, title: "Test Movie" });
    mutate();
  };

  const handleRemove = async (movieId) => {
    await removeFavorite({ movieId });
    mutate();
  };

  if (!favorites) return <p>Loading...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">🎞 我的收藏</h1>
      <button
        onClick={handleAdd}
        className="bg-blue-500 text-white px-3 py-1 rounded mb-4"
      >
        + 新增收藏
      </button>
      <ul className="space-y-2">
        {favorites.map((f) => (
          <li key={f.movieId} className="flex justify-between border-b pb-2">
            <span>{f.title}</span>
            <button
              onClick={() => handleRemove(f.movieId)}
              className="text-red-500"
            >
              移除
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
