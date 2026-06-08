// Outfit Recommender Project
// TrendingMen JavaScript source code
//
// Author: Kyle Hong, Aashrita Yeligireddy
// Version: 1.0

import "./Trending.css";
import { Link } from "react-router-dom";

export default function TrendingMen() {

  const menImages = [
    "https://i.pinimg.com/736x/3a/5e/67/3a5e6746d455d4ac0588221acd7fe66b.jpg",
    "https://i.pinimg.com/736x/63/8d/88/638d887cfb1e51c2ebaa8ebf6959f406.jpg",
    "https://i.pinimg.com/736x/e8/78/1b/e8781bfa9e43931e029922054b06c0df.jpg",
    "https://i.pinimg.com/736x/02/92/ac/0292ac808be7d72537ef0fe1a48423f1.jpg",
    "https://i.pinimg.com/1200x/0f/bd/48/0fbd484fdb2c97f79d394f5f1fa9e473.jpg",
    "https://i.pinimg.com/1200x/26/94/e6/2694e60e8062fcded0ea9469c4062076.jpg",
  ];

  return (
    <div className="TrendingPage">
      <div className="TrendingHeader">
        <Link to="/" className="BackButton">
          ← Back
        </Link>
        <h1 className="TrendingTitle">Winter Styles for Men</h1>
      </div>

      <div className="TrendingGrid">
        {menImages.map((img, index) => (
          <div key={index} className="TrendingItem">
            <img src={img} alt={`Men outfit ${index + 1}`} />
          </div>
        ))}
      </div>
    </div>
  );
}
