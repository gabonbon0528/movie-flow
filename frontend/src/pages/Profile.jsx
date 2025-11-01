import { fetcher, useSWR } from "../lib/swr";

export default function Profile() {
  const { data, error, isLoading } = useSWR("/auth/profile", fetcher);

  if (isLoading) return <p>載入中...</p>;
  if (error) return <p>尚未登入</p>;

  return (
    <div className="p-4">
      <h1 className="text-xl font-semibold">👋 Hello, {data.user.username}</h1>
      <p>ID: {data.user.id}</p>
    </div>
  );
}
