// This page has been generated with the help of ChatGPT
// Prompts:
// How to set up different columns of panels?
// How to do fade in feature?

import { Link } from "react-router-dom";
import "./HomePage.css";

export default function HomePage() {
  return (
    <div className="page-container">

      <h1 className="title">Outfit Recommender</h1>

      <div className="content-layout">

        {/* LEFT SIDE */}
        <div className="left-menu">
          <Link to="/TrendingMen" className="menu-item">
            Winter Styles for Men
          </Link>

          <Link to="/TrendingWomen" className="menu-item">
            Winter Styles for Women
          </Link>

          <Link to="/Calendar" className="menu-item">
            Calendar
          </Link>

          <Link to="/Weather" className="menu-item">
            Weather
          </Link>

          <Link to="/Closet" className="menu-item">
            Closet
          </Link>

          <Link to="/Recommendation" className="menu-item">
            Recommendation
          </Link>
        </div>

        {/* RIGHT SIDE */}
        <div className="right-panel">
          <div className="welcome-box">
            <h2>Welcome!</h2>
            <p>Let's create your perfect outfit.</p>
          </div>

          <img
            src="https://images.unsplash.com/photo-1557777586-f6682739fcf3?q=80&w=1935&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Fashion Preview"
            className="preview-image"
          />
        </div>

      </div>
    </div>
  );
}