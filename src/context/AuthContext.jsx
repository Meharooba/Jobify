
import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("jobify_user")) || null;
    } catch {
      return null;
    }
  });

  function register(name, email, password) {
    const users = JSON.parse(localStorage.getItem("jobify_users")) || [];

    const existingUser = users.find(
      (item) => item.email === email
    );

    if (existingUser) {
      return "An account with this email already exists.";
    }

    const newUser = { name, email, password };

    localStorage.setItem(
      "jobify_users",
      JSON.stringify([...users, newUser])
    );

    localStorage.setItem("jobify_user", JSON.stringify(newUser));
    setUser(newUser);

    return null;
  }

  function login(email, password) {
    const users = JSON.parse(localStorage.getItem("jobify_users")) || [];

    const foundUser = users.find(
      (item) => item.email === email && item.password === password
    );

    if (!foundUser) {
      return "Invalid email or password.";
    }

    localStorage.setItem("jobify_user", JSON.stringify(foundUser));
    setUser(foundUser);

    return null;
  }

  function logout() {
    localStorage.removeItem("jobify_user");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
