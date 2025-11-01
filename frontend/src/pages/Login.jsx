import { useState } from "react";
import { useSWRMutation, poster } from "../lib/swr";
import { useNavigate } from "react-router-dom";
export default function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { trigger, isMutating, error } = useSWRMutation("/auth/login", poster);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = await trigger({ username, password });
      localStorage.setItem("token", data.token);
      alert("登入成功");
      navigate("/profile");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="flex flex-col items-center mt-20">
      <h1 className="text-2xl font-bold mb-4">🎬 MovieFlow Login</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 w-64">
        <input
          className="border p-2 rounded"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="帳號 (demo)"
        />
        <input
          type="password"
          className="border p-2 rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="密碼 (demo123)"
        />
        <button
          className="bg-blue-500 text-white p-2 rounded disabled:opacity-50"
          disabled={isMutating}
        >
          {isMutating ? "登入中..." : "登入"}
        </button>
      </form>
      {error && <p className="text-red-500 mt-3">{error}</p>}
    </div>
  );
}
