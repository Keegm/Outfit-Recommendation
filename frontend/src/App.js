// Outfit Recommender Project
// App JavaScript source code
//
// Author: Kyle Hong
// Version: 1.0
//

import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useAuth } from "./contexts/AuthContext";

import LandingPage from "./pages/LandingPage";
import HomePage from "./pages/HomePage";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import TrendingMen from "./pages/TrendingMen";
import TrendingWomen from "./pages/TrendingWomen";
import Calendar from "./pages/Calendar";
import Weather from "./pages/Weather";
import Closet from "./pages/Closet";
import Recommendation from "./pages/Recommendation";
import Navbar from "./pages/Navbar";

export default function App() {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  const noNavbarPaths = ["/", "/signin", "/signup"];
  const showNavbar = !noNavbarPaths.includes(location.pathname);

  return (
    <div>
      {showNavbar && <Navbar />}

      <Routes>
        {/* Landing page for non-authenticated users */}
        <Route
          path="/"
          element={
            isAuthenticated ? <Navigate to="/home" replace /> : <LandingPage />
          }
        />

        {/* Home page for authenticated users */}
        <Route
          path="/home"
          element={
            isAuthenticated ? <HomePage /> : <Navigate to="/" replace />
          }
        />

        {/* Authentication routes */}
        <Route
          path="/signin"
          element={
            isAuthenticated ? <Navigate to="/home" replace /> : <SignIn />
          }
        />
        <Route
          path="/signup"
          element={
            isAuthenticated ? <Navigate to="/home" replace /> : <SignUp />
          }
        />

        {/* Main app pages */}
        <Route
          path="/closet"
          element={
            isAuthenticated ? <Closet /> : <Navigate to="/" replace />
          }
        />
        <Route
          path="/trendingmen"
          element={
            isAuthenticated ? <TrendingMen /> : <Navigate to="/" replace />
          }
        />
        <Route
          path="/trendingwomen"
          element={
            isAuthenticated ? <TrendingWomen /> : <Navigate to="/" replace />
          }
        />
        <Route
          path="/calendar"
          element={
            isAuthenticated ? <Calendar /> : <Navigate to="/" replace />
          }
        />
        <Route
          path="/weather"
          element={
            isAuthenticated ? <Weather /> : <Navigate to="/" replace />
          }
        />
        <Route
          path="/recommendation"
          element={
            isAuthenticated ? <Recommendation /> : <Navigate to="/" replace />
          }
        />

        {/* Redirect any unknown route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}