import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTheme } from "../contexts/ThemeContext";
import { useUser } from "../contexts/UserContext";

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const { user, login, logout } = useUser();
  const navigate = useNavigate();

  const handleLogin = () => {
    login(); // uses dummy user; in real app you'd show a form
    navigate("/profile");
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/" className="brand">ThemeUserApp</Link>
      </div>

      <div className="nav-right">
        <button className="btn" onClick={toggleTheme}>
          {theme === "light" ? "Switch to Dark" : "Switch to Light"}
        </button>

        <Link to="/" className="nav-link">Home</Link>

        <Link to="/profile" className="nav-link">Profile</Link>

        {user ? (
          <>
            <span className="user">Hi, {user.name}</span>
            <button className="btn outline" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <button className="btn primary" onClick={handleLogin}>Login</button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
