import { Navigate } from "react-router-dom";
import { isTokenValid } from "./AuthToken";

export default function ProtectedRoute({ children }) {

  if (!isTokenValid()) {
    console.log("Preusmeri na login");
    return <Navigate to="/" replace />;
  }

  return children;
}