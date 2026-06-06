import React, { Children } from "react";
import api from "../utils/axios";

export const AuthContext = React.createContext();

export const AuthProvider = ({ Children }) => {
  const [user, setUser] = React.useState(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
        const {data}= await api.post("/auth/login",{email, password})
        setUser(data);
        localStorage.setItem("user", JSON.stringify(data))
        localStorage.setItem("token", data.token)
        return data
    } catch (error) {
       console.error("Login failed", error)
       throw error 
    } 
  };
  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };
  return <AuthContext.Provider value={user, loading, login, logout}>{Children}</AuthContext.Provider>;
};
