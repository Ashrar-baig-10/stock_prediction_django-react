import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";
import { Navigate } from "react-router-dom";

function PublicRoute({ children }) {
  const { isLoggedin } = useContext(AuthContext);
  return !isLoggedin ? children : <Navigate to="/dashboard" />;
}

export default PublicRoute;
