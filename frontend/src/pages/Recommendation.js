// Outfit Recommender Project
// Recommendation JavaScript source code
//
// Author: Kyle Hong
// Version: 1.1
//
// Updated to use the logged-in user's ID instead of a hard-coded userId.
// src/pages/Recommendation.js

import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import Navbar from "../pages/Navbar";
import { Box, Card, CardContent, Typography, Button } from "@mui/material";
import { useAuth } from "../contexts/AuthContext";
import config from "../config";

const Recommendation = () => {
  const { user } = useAuth();

  const [recommendation, setRecommendation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch recommendation for the logged-in user
  const fetchRecommendation = useCallback(async () => {
    if (!user) {
      setError("You must be signed in to see recommendations.");
      setRecommendation(null);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch(
        `${config.API_BASE_URL}/recommendations/outfit?userId=${user.id}`
      );

      if (!res.ok) {
        throw new Error(`Failed to fetch recommendation: ${res.status}`);
      }

      const data = await res.json();
      setRecommendation(data);
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to fetch recommendation.");
      setRecommendation(null);
    } finally {
      setLoading(false);
    }
  }, [user]);

  // Fetch on component mount and when user changes
  useEffect(() => {
    fetchRecommendation();
  }, [fetchRecommendation]);

  // If not logged in, tell them to sign in
  if (!user) {
    return (
      <>
      <Navbar/>
      <Box sx={{ p: 4 }}>
        <Typography variant="h5" sx={{ mt: 4 }}>
          Please <Link to="/signin">sign in</Link> to see outfit recommendations.
        </Typography>
      </Box>
      </>
    );
  }

  return (
    <>
    <Box sx={{ p: 4 }}>

      <Typography variant="h4" sx={{ mb: 2 }}>
        Outfit Recommendation
      </Typography>

      <Button
        variant="contained"
        color="primary"
        onClick={fetchRecommendation}
        sx={{ mb: 3 }}
      >
        Refresh Recommendation
      </Button>

      {loading && <Typography>Loading recommendation...</Typography>}
      {error && <Typography color="error">{error}</Typography>}

      {recommendation && !loading && (
        <>
          <Typography variant="subtitle1" sx={{ mb: 2 }}>
            Season: {recommendation.season ?? "Any"} | Occasion:{" "}
            {recommendation.occasion ?? "Any"}
          </Typography>

          <Typography variant="body1" sx={{ mb: 3 }}>
            {recommendation.rationale}
          </Typography>

          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
            {recommendation.items.length === 0 && (
              <Typography>No items available to recommend.</Typography>
            )}

            {recommendation.items.map((item) => (
              <Card key={item.id} sx={{ width: 200 }}>
                {item.photoUrl && (
                  <img
                    src={item.photoUrl}
                    alt={item.name}
                    style={{
                      width: "100%",
                      height: "auto",
                      borderRadius: 4,
                    }}
                  />
                )}
                <CardContent>
                  <Typography variant="h6">{item.name}</Typography>
                  <Typography variant="body2">
                    Type: {item.type}
                    <br />
                    Color: {item.color}
                    <br />
                    Season: {item.season}
                    <br />
                    Style: {item.style}
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </Box>
        </>
      )}
    </Box>
    </>
  );
};

export default Recommendation;
