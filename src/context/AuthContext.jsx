import React, { createContext } from "react";
import { useState } from "react";
import { useEffect } from "react";
export const userDataContext = createContext();
const AuthContext = (props) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (localStorage.getItem("user")) {
      setUser(JSON.parse(localStorage.getItem("user")));
    }
    setLoading(false)
  }, []);

  const login = (userData) => {
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };
  const isAuthenticated = Boolean(user);

  return (
    <userDataContext.Provider value={{ user, login, logout, isAuthenticated,loading }}>
      {props.children}
    </userDataContext.Provider>
  );
};

export default AuthContext;
