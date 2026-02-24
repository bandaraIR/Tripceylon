import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load from sessionStorage on refresh (more compatible than localStorage in some envs)
  useEffect(() => {
    try {
      const t = sessionStorage.getItem("token");
      const u = sessionStorage.getItem("user");
      if (t && u) {
        setToken(t);
        setUser(JSON.parse(u));
      }
    } catch (err) {
      console.warn("Could not read from sessionStorage:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  const login = (data) => {
    // Support common response shapes:
    // 1) { token, user: {...} }
    // 2) { token, ...userFields }
    // 3) { accessToken, user: {...} }
    const authToken = data?.token || data?.accessToken || data?.jwt || null;

    const userData = data?.user
      ? data.user
      : {
          name: data?.name,
          email: data?.email,
          role: data?.role, // keep role if backend sends it at top-level
          id: data?.id || data?._id,
        };

    if (!authToken) {
      console.warn("Login payload missing token:", data);
    }

    try {
      if (authToken) sessionStorage.setItem("token", authToken);
      sessionStorage.setItem("user", JSON.stringify(userData));
    } catch (err) {
      console.warn("Could not save to sessionStorage:", err);
    }

    setToken(authToken);
    setUser(userData);
  };

  const logout = () => {
    try {
      sessionStorage.removeItem("token");
      sessionStorage.removeItem("user");
    } catch (err) {
      console.warn("Could not clear sessionStorage:", err);
    }
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, loading, isLoggedIn: !!token }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);