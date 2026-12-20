import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, LogOut, User, FileText, Menu, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const handleLogout = () => {
    logout();
    closeMenu();
    navigate("/");
  };

  return (
    <header className="navbar">
      <div className="nav-container">
        <div className="nav-top-row">
          <Link to="/" className="nav-logo" onClick={closeMenu}>
            <Search size={20} strokeWidth={2.5} />
            <span>
              Trace<span className="logo-accent">It</span>
            </span>
          </Link>

          <button
            className="hamburger-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <div className={`nav-menu ${menuOpen ? "open" : ""}`}>
          <nav className="nav-links">
            <Link to="/" onClick={closeMenu}>
              Home
            </Link>
            <Link to="/discover" onClick={closeMenu}>
              Discover
            </Link>
            <Link to="/report" onClick={closeMenu}>
              Report an item
            </Link>
            {user && (
              <Link to="/my-reports" onClick={closeMenu}>
                <FileText size={16} /> My Reports
              </Link>
            )}
          </nav>

          <div className="nav-actions">
            {user ? (
              <>
                <Link
                  to="/profile"
                  className="btn-text"
                  onClick={closeMenu}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.35rem",
                  }}
                >
                  <User size={16} /> Profile
                </Link>
                <button onClick={handleLogout} className="btn-outline">
                  <LogOut size={16} /> Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-text" onClick={closeMenu}>
                  Log in
                </Link>
                <Link
                  to="/register"
                  className="btn-primary"
                  onClick={closeMenu}
                >
                  Join the network
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
