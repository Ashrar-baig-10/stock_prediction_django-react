import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";
import { Navigate } from "react-router-dom";

function PrivateRoute({ children }) {
  const { isLoggedin } = useContext(AuthContext);

  return isLoggedin ? children : <Navigate to="/login"></Navigate>;
}

export default PrivateRoute;
