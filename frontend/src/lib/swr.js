import useSWR from "swr";
import useSWRMutation from "swr/mutation";
export { useSWRConfig } from "swr";

const API_BASE = "http://localhost:3001/api";

export const swrConfig = {
  revalidateOnFocus: true,
  revalidateOnReconnect: true,
  shouldRetryOnError: true,
  errorRetryCount: 3,
  dedupingInterval: 2000,
};

export const fetcher = async (url) => {
  const token = localStorage.getItem("token");
  const res = await fetch(`${API_BASE}${url}`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });

  if (res.status === 401) {
    localStorage.removeItem("token");
    window.location.href = "/login";
    throw new Error("Token expired");
  }

  if (!res.ok) {
    const errorMessage = (await res.json())?.message || "Fetch failed";
    throw new Error(errorMessage);
  }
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

  if (!res.ok) {
    const errorMessage = (await res.json())?.message || "Post failed";
    throw new Error(errorMessage);
  }
  return res.json();
};

export const deleter = async (url, { arg }) => {
  const token = localStorage.getItem("token");
  const res = await fetch(`${API_BASE}${url}/${arg}`, {
    method: "DELETE",
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });

  if (!res.ok) {
    const errorMessage = (await res.json())?.message || "Delete failed";
    throw new Error(errorMessage);
  }
  return res.json();
};

export { useSWR, useSWRMutation };
