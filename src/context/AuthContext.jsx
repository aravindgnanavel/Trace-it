import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("traceit_current_user");
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem("traceit_current_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("traceit_current_user");
    }
  }, [user]);

  const register = ({ name, email, password, location = "" }) => {
    const users = JSON.parse(localStorage.getItem("traceit_users") || "[]");
    const exists = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      return { success: false, message: "An account with this email already exists." };
    }
    const newUser = {
      id: "user-" + Date.now(),
      name,
      email,
      password,
      location,
      bio: "",
    };
    localStorage.setItem("traceit_users", JSON.stringify([...users, newUser]));
    const { password: _, ...safeUser } = newUser;
    setUser(safeUser);
    return { success: true };
  };

  const login = ({ email, password }) => {
    const users = JSON.parse(localStorage.getItem("traceit_users") || "[]");
    const found = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!found) {
      return { success: false, message: "Invalid email or password." };
    }
    const { password: _, ...safeUser } = found;
    setUser(safeUser);
    return { success: true };
  };

  const logout = () => setUser(null);

  const updateProfile = (updatedData) => {
    const updatedUser = { ...user, ...updatedData };
    setUser(updatedUser);
    const users = JSON.parse(localStorage.getItem("traceit_users") || "[]");
    const updatedUsers = users.map((u) =>
      u.id === user.id ? { ...u, ...updatedData } : u
    );
    localStorage.setItem("traceit_users", JSON.stringify(updatedUsers));
  };

  return (
    <AuthContext.Provider value={{ user, register, login, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);