import React, { createContext, useState, useEffect, useContext } from "react";
import API from "../api/axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      API.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      restoreUser();
    } else {
      setLoading(false);
    }
  }, []);

   
const restoreUser = async () => {
  try {
    const res = await API.get("/auth/me");
    setUser(res.data);
  } catch (err) {
    console.warn("⚠️ Auth restore failed:", err.message);
  } finally {
    setLoading(false);
  }
};


   
  const login = async (email, password) => {
    const res = await API.post("/auth/login", { email, password });
    const { token, user } = res.data;

    localStorage.setItem("token", token);
    API.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    setUser(user);
    return res.data;
  };

  
  const signup = async (name, email, password, role) => {
    const res = await API.post("/auth/signup", {
      name,
      email,
      password,
      role,
    });
    return res.data;
  };

  
  const logout = () => {
    localStorage.removeItem("token");
    delete API.defaults.headers.common["Authorization"];
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, setUser, login, signup, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
