// Outfit Recommender Project
// Admin dashboard javascript source code
//
// Author: A
// Version: 1.0
//

import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { apiService } from '../services/api';
import { Box, Typography, Button } from '@mui/material';

export default function AdminDashboard() {
  const { currentUser, logout } = useAuth();
  const [trends, setTrends] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!currentUser || currentUser.role !== 'admin') {
      navigate('/signin');
    }
  }, [currentUser, navigate]);

  const handleFetchTrends = async () => {
    const data = await apiService.getTrends();
    setTrends(data);
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4">Admin Dashboard</Typography>
      <Typography variant="body1" sx={{ mt: 2 }}>
        Welcome, {currentUser?.displayName || 'Admin'}!
      </Typography>

      <Button variant="contained" sx={{ mt: 3 }} onClick={handleFetchTrends}>
        View Current Trends
      </Button>

      {trends.length > 0 && (
        <Box sx={{ mt: 2 }}>
          {trends.map((t, idx) => (
            <Typography key={idx}>{t.name}</Typography>
          ))}
        </Box>
      )}

      <Button
        variant="outlined"
        sx={{ mt: 4 }}
        color="error"
        onClick={() => {
          logout();
          navigate('/signin');
        }}
      >
        Log Out
      </Button>
    </Box>
  );
}
