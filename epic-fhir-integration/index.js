/**
 * Epic FHIR API Integration Server
 * 
 * Main entry point for the Epic FHIR API integration application.
 * This server provides routes for OAuth 2.0 authentication with Epic's FHIR API
 * and endpoints for fetching appointment data.
 */

const express = require('express');
const cors = require('cors');
const epicFhirRouter = require('../server/epicFhir');
require('dotenv').config();

// Create Express app
const app = express();
const PORT = process.env.PORT || 3001;

// Configure middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Configure CORS
app.use(cors({
  origin: process.env.FRONTEND_URL || '*', // Allow specified frontend or all origins in development
  credentials: true, // Allow cookies for session management
}));

// Health check route
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    message: 'Epic FHIR API Integration server is running',
    version: '1.0.0'
  });
});

// Use Epic FHIR router for API routes
app.use('/api/epic', epicFhirRouter);

// Root route with documentation
app.get('/', (req, res) => {
  res.json({
    name: 'Epic FHIR API Integration',
    description: 'API for connecting to Epic\'s FHIR Appointment.Read endpoint using OAuth 2.0',
    version: '1.0.0',
    endpoints: [
      {
        path: '/api/epic/login',
        method: 'GET',
        description: 'Redirects to Epic\'s OAuth login page'
      },
      {
        path: '/api/epic/callback',
        method: 'GET',
        description: 'Callback endpoint for Epic OAuth process'
      },
      {
        path: '/api/epic/appointment/:id',
        method: 'GET',
        description: 'Fetches a specific appointment by ID'
      },
      {
        path: '/api/epic/appointments',
        method: 'GET',
        description: 'Fetches all appointments for the authenticated user'
      },
      {
        path: '/api/epic/check-auth',
        method: 'GET',
        description: 'Checks if user is authenticated with valid token'
      },
      {
        path: '/api/epic/logout',
        method: 'GET',
        description: 'Logs out user and clears session'
      }
    ]
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Unhandled Error:', err);
  res.status(500).json({
    success: false,
    message: 'Internal Server Error',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// Start server
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Epic FHIR API Integration server running on port ${PORT}`);
    console.log(`Visit http://localhost:${PORT} for documentation`);
  });
}

// Export for testing or importing in other files
module.exports = app;