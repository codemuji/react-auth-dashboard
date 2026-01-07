import React, { useContext } from "react";
import { useState } from "react";
import { userDataContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [userName, setUserName] = useState("");
  const navigate = useNavigate();
  const userData = useContext(userDataContext);
  const userLogin = () => {
    userData.login({ name: userName });
    navigate("/dashboard")
  };
  return (
    <div className="flex justify-center items-center flex-col gap-10">
      <h1 className="text-5xl font-bold text-center">Login</h1>
      <input
        onChange={(e) => {
          setUserName(e.target.value);
        }}
        value={userName}
        className="w-[40vw] text-black bg-amber-200 px-5 py-2 outline-none rounded active:scale-95"
        type="text"
      />
      <button
        onClick={userLogin}
        className="bg-green-500 px-3 py-2 rounded active:scale-95"
      >
        Login
      </button>
    </div>
  );
};

export default Login;
