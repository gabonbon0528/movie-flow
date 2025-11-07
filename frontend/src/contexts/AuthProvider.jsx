import { useEffect } from "react";
import { useSWR, fetcher } from "../lib/swr";
import AuthContext from "./AuthContext";

export default function AuthProvider({ children }) {
  const { data, mutate, error } = useSWR("/auth/profile", fetcher);
  const user = data?.user ?? null;

  const login = async (token) => {
    localStorage.setItem("token", token);
    mutate();
  };

  const logout = () => {
    localStorage.removeItem("token");
    mutate(null, false);
  };

  useEffect(() => {
    const listener = () => mutate();
    window.addEventListener("storage", listener);
    return () => window.removeEventListener("storage", listener);
  }, [mutate]);

  return (
    <AuthContext.Provider value={{ user, login, logout, error }}>
      {children}
    </AuthContext.Provider>
  );
}
