import { Navigate } from "react-router-dom";

const PrivateRoute = ({ children }) => {
  const username = sessionStorage.getItem("username");
  const password = sessionStorage.getItem("password");

  if (username === "harry" && password === "harry123") return children;
  else return <Navigate to="/login" />;
};

export default PrivateRoute;
