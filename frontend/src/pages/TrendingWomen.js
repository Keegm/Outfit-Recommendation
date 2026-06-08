// Outfit Recommender Project
// TrendingWomen JavaScript source code
//
// Author: Kyle Hong, Aashrita Yeligireddy
// Version: 1.0

import "./Trending.css";
import { Link } from "react-router-dom";

export default function TrendingWomen() {

  const womenImages = [
    "https://i.pinimg.com/736x/14/57/76/1457763a3daa8fce5c82bb4d13bdfb38.jpg",
    "https://i.pinimg.com/1200x/2c/d4/a7/2cd4a742e6405465c5dc03ce2f840602.jpg",
    "https://i.pinimg.com/736x/6a/2c/2d/6a2c2dd5278f84f75cc8ad5d461d49b9.jpg",
    "https://i.pinimg.com/736x/16/74/1e/16741e6f892976885e7b99cf415bbad1.jpg",
    "https://i.pinimg.com/736x/fd/52/31/fd52319bbe2745cb1cb6416d56aac38a.jpg",
    "https://i.pinimg.com/736x/0e/97/9b/0e979bcdf4f09a1c963bcd930f244916.jpg",
  ];

  return (
    <div className="TrendingPage">
      <div className="TrendingHeader">
        <Link to="/" className="BackButton">
          ← Back
        </Link>
        <h1 className="TrendingTitle">Winter Styles for Women</h1>
      </div>

      <div className="TrendingGrid">
        {womenImages.map((img, index) => (
          <div key={index} className="TrendingItem">
            <img src={img} alt={`Women outfit ${index + 1}`} />
          </div>
        ))}
      </div>
    </div>
  );
}
