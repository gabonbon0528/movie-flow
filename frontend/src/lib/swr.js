import useSWR from "swr";
import useSWRMutation from "swr/mutation";

const API_BASE = "http://localhost:3001/api";

export const fetcher = async (url) => {
  const token = localStorage.getItem("token");
  const res = await fetch(`${API_BASE}${url}`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });

  if (!res.ok) throw new Error("Fetch failed");
  return res.json();
};

export const poster = async (url, { arg }) => {
  const token = localStorage.getItem("token");
  const res = await fetch(`${API_BASE}${url}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(arg),
  });

  if (!res.ok) throw new Error("Post failed");
  return res.json();
};

export { useSWR, useSWRMutation };
