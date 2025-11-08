import { deleter, fetcher, poster, useSWR, useSWRMutation } from "../lib/swr";

export default function Favorites() {
  const { data: favorites, mutate } = useSWR("/favorites", fetcher);

  const { trigger: addFavorite } = useSWRMutation("/favorites", poster);

  const { trigger: removeFavorite, error: removeError } = useSWRMutation(
    "/favorites",
    deleter
  );

  const handleAdd = async () => {
    await addFavorite({ movieId: 1, title: "Test Movie" });
    mutate();
  };

  const handleRemove = async (movieId) => {
    await removeFavorite(movieId);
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
