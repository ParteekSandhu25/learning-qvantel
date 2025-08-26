// This will prevent authenticated users from accessing this route
import { Navigate } from "react-router-dom";

function OpenRoute({ children }) {
  const username = sessionStorage.getItem("username");
  const password = sessionStorage.getItem("password");

  if (username !== "harry" || password !== "harry123") {
    return children;
  } else {
    return <Navigate to="/dashboard/home" />;
  }
}

export default OpenRoute;
