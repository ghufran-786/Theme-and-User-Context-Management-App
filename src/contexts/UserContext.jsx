import React, { createContext, useContext, useState, useEffect } from "react";

const UserContext = createContext();

const DUMMY_USER = { name: "Ghufran Husain", email: "ghufran@example.com" };

export const UserProvider = ({ children }) => {
  const saved = localStorage.getItem("app_user");
  const [user, setUser] = useState(saved ? JSON.parse(saved) : null);

  useEffect(() => {
    if (user) localStorage.setItem("app_user", JSON.stringify(user));
    else localStorage.removeItem("app_user");
  }, [user]);

  const login = (payload = DUMMY_USER) => setUser(payload);
  const logout = () => setUser(null);

  return (
    <UserContext.Provider value={{ user, login, logout }}>
      {children}
    </UserContext.Provider>
  );
};

// convenience hook
export const useUser = () => useContext(UserContext);
