import { createContext, useState, useEffect } from "react";
import axiosInstance from "../API/axiosInstance";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem("user");
      return raw ? JSON.parse(raw) : null;
    } catch (err) {
      return null;
    }
  });

  // ensure axios has the token header when the app initializes
  useEffect(() => {
    try {
      const token = localStorage.getItem("token");
      if (token) {
        axiosInstance.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      } else {
        delete axiosInstance.defaults.headers.common["Authorization"];
      }
    } catch (err) {
      // ignore
    }
  }, []);

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};
