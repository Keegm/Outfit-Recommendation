import { Link } from "react-router-dom";
import "./LandingPage.css";

export default function LandingPage() {
  return (
    <div className="LandingContainer">
      <div className="LandingOverlay">

        <div className="LandingTitleBox">
          <h1>Outfit Recommender</h1>
        </div>
        
        <div className="LandingBox">
          <h1 className="LandingTitle">Welcome!</h1>
          <p className="LandingText">
            Sign in for a personalized experience.
          </p>

          <div className="LandingButtons">
            <Link to="/signin">
              <button className="LandingButton">Sign In</button>
            </Link>
            <Link to="/signup">
              <button className="LandingButton Outline">Sign Up</button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}