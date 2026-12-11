import { createContext, useCallback, useEffect, useState } from "react";
import { getMyProfile } from "../api/services";

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext(null);

export default function AuthContextProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("userToken"));
  const [userData, setUserData] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("userData")) || null;
    } catch {
      return null;
    }
  });

  const login = useCallback((newToken, user) => {
    localStorage.setItem("userToken", newToken);
    setToken(newToken);
    if (user) {
      localStorage.setItem("userData", JSON.stringify(user));
      setUserData(user);
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("userToken");
    localStorage.removeItem("userData");
    setToken(null);
    setUserData(null);
  }, []);

  const updateUser = useCallback((user) => {
    localStorage.setItem("userData", JSON.stringify(user));
    setUserData(user);
  }, []);

  // refresh the logged-in user's data whenever we have a token
  useEffect(() => {
    if (!token) return;
    getMyProfile()
      .then((res) => {
        const user = res?.data?.user || res?.user;
        if (user) updateUser(user);
      })
      .catch((err) => {
        if (err?.response?.status === 401) logout();
      });
  }, [token, updateUser, logout]);

  return (
    <AuthContext.Provider value={{ token, userData, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}
