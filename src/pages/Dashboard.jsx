import React from "react";
import { userDataContext } from "../context/AuthContext";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
const Dashboard = () => {
  const auth = useContext(userDataContext);
  console.log(auth);
  const navigate = useNavigate();
  const logOut = () => {
    auth.logout();
    navigate("/login");
  };
  return (
    <div>
      <h1 className="text-5xl ">Welcome, {auth.user?.name}</h1>
      <button className="px-3 py-2 bg-red-500 border-none" onClick={logOut}>
        Logout
      </button>
    </div>
  );
};

export default Dashboard;
