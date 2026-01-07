import React from "react";
import { useContext } from "react";
import { userDataContext } from "../context/AuthContext";
import { Navigate } from "react-router-dom";


const ProtectedRoute = ({ children }) => {
  const auth = useContext(userDataContext);
  if (auth.loading) return null;

  if (!auth.isAuthenticated) {
    return <Navigate to={"/login"} />;
  }
  return children;
};

export default ProtectedRoute;
