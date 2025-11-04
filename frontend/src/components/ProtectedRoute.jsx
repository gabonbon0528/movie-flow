import { useEffect } from "react";
import useAuth from "../contexts/useAuth";
import { useNavigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const { user, error } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (error) navigate("/login");
  }, [error, navigate]);

  if (!user) return <p className="p-4">驗證中...</p>;
  return children;
}
