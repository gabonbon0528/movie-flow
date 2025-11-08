import { useEffect } from "react";
import { useSWR, fetcher } from "../lib/swr";
import AuthContext from "./AuthContext";

export default function AuthProvider({ children }) {
  const token = localStorage.getItem("token");
  const { data, mutate, error } = useSWR(
    token ? "/auth/profile" : null,
    fetcher
  );
  const user = data?.user ?? null;

  const login = async (newToken) => {
    localStorage.setItem("token", newToken);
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
