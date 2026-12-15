import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);
const API = "http://localhost:5000/api";

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("rewear_token"));
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("rewear_user") || "null"),
  );
  const [checking, setChecking] = useState(Boolean(token));

  useEffect(() => {
    if (!token) {
      setChecking(false);
      return;
    }
    fetch(`${API}/auth/me`, { headers: { Authorization: `Bearer ${token}` } })
      .then(async (r) => {
        if (!r.ok) throw new Error("Session expired");
        return r.json();
      })
      .then((data) => {
        setUser(data.user);
        localStorage.setItem("rewear_user", JSON.stringify(data.user));
      })
      .catch(() => {
        localStorage.removeItem("rewear_token");
        localStorage.removeItem("rewear_user");
        setToken(null);
        setUser(null);
      })
      .finally(() => setChecking(false));
  }, []);

  function login(data) {
    localStorage.setItem("rewear_token", data.token);
    localStorage.setItem("rewear_user", JSON.stringify(data.user));
    setToken(data.token);
    setUser(data.user);
  }

  function logout() {
    localStorage.removeItem("rewear_token");
    localStorage.removeItem("rewear_user");
    setToken(null);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ token, user, login, logout, checking }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
