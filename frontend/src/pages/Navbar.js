import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import "./Navbar.css";

export default function Navbar() {
  const location = useLocation();
  const { user, logout } = useAuth();

  const isHomePage = location.pathname === "/home"; 

  return (
    <nav className="navbar">

      {/* Left side */}
      {!isHomePage && (
        <div className="nav-left">
          <Link to="/" className="nav-title">Outfit Recommender</Link>
        </div>
      )}

      {/* Right side */}
      <div className="nav-right">

        {!isHomePage && (
          <>
            <Link to="/HomePage" className="nav-link">Home</Link>
            <Link to="/Closet" className="nav-link">Closet</Link>
            <Link to="/Recommendation" className="nav-link">Recommendation</Link>
          </>
        )}

        <span className="nav-welcome">
          Welcome, {user?.displayName || "User"}
        </span>

        <button className="signout-button" onClick={logout}>
          Sign Out
        </button>
      </div>
    </nav>
  );
}
