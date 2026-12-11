import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../../Context/AuthContext";

export function ProtectedRoute({ children }) {
  const { token } = useContext(AuthContext);
  return token ? children : <Navigate to="/login" replace />;
}

export function GuestRoute({ children }) {
  const { token } = useContext(AuthContext);
  return token ? <Navigate to="/" replace /> : children;
}
