/**
 * Epic FHIR API Integration
 * 
 * This file handles the connection to Epic's FHIR API with OAuth 2.0
 * for accessing patient appointment data.
 * 
 * Supports mock data mode for development and testing.
 */

import express from 'express';
import axios from 'axios';
import cors from 'cors';
import session from 'express-session';
import * as queryString from 'query-string';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import dotenv from 'dotenv';
import * as mockData from '../epic-fhir-integration/mockData.js';

// Setup __dirname equivalent for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load environment variables
dotenv.config();

// Determine if mock data mode is enabled
const USE_MOCK_DATA = process.env.USE_MOCK_DATA === 'true';

// Create Express router
const router = express.Router();

// Configure middleware
router.use(express.json());
router.use(cors());
router.use(session({
  secret: process.env.SESSION_SECRET || 'epic-fhir-integration-secret',
  resave: false,
  saveUninitialized: true,
  cookie: { secure: process.env.NODE_ENV === 'production' }
}));

// Constants for Epic FHIR API
const EPIC_AUTH_URL = process.env.EPIC_AUTH_URL || 'https://fhir.epic.com/interconnect-fhir-oauth/oauth2/authorize';
const EPIC_TOKEN_URL = process.env.EPIC_TOKEN_URL || 'https://fhir.epic.com/interconnect-fhir-oauth/oauth2/token';
const EPIC_FHIR_API_URL = process.env.EPIC_FHIR_API_URL || 'https://fhir.epic.com/interconnect-fhir-oauth/api/FHIR/STU3';

/**
 * @route   GET /status
 * @desc    Display the status of the API and configuration
 * @access  Public
 */
router.get('/status', (req, res) => {
  const envStatus = {
    mockMode: USE_MOCK_DATA,
    nodeEnv: process.env.NODE_ENV || 'development',
    hasRequiredSecrets: {
      clientId: !!process.env.CLIENT_ID,
      clientSecret: !!process.env.CLIENT_SECRET,
      redirectUri: !!process.env.REDIRECT_URI,
      sessionSecret: !!process.env.SESSION_SECRET,
      epicAuthUrl: !!process.env.EPIC_AUTH_URL,
      epicTokenUrl: !!process.env.EPIC_TOKEN_URL,
      epicFhirApiUrl: !!process.env.EPIC_FHIR_API_URL
    }
  };
  
  return res.json({
    success: true,
    status: 'Epic FHIR API Integration is running',
    mockMode: USE_MOCK_DATA,
    config: envStatus,
    time: new Date().toISOString()
  });
});

/**
 * @route   GET /login
 * @desc    Redirect to Epic's OAuth login page
 * @access  Public
 */
router.get('/login', (req, res) => {
  try {
    // If mock data mode is enabled, simulate a successful login
    if (USE_MOCK_DATA) {
      console.log('Using mock data mode - simulating successful login');
      
      // In mock mode, we'll set up a mock session directly
      const mockAuth = mockData.getAuthResponse();
      req.session.accessToken = mockAuth.access_token;
      req.session.tokenExpiry = Date.now() + (mockAuth.expires_in * 1000);
      req.session.authState = mockAuth.state;
      
      // Redirect to a success page or return success JSON
      return res.json({
        success: true,
        message: 'Successfully logged in with mock data',
        mockMode: true,
        expiresIn: mockAuth.expires_in
      });
    }
    
    // Regular OAuth flow for real Epic API
    // Verify required environment variables
    if (!process.env.CLIENT_ID || !process.env.REDIRECT_URI) {
      console.error('Missing required environment variables: CLIENT_ID or REDIRECT_URI');
      return res.status(500).json({ 
        success: false, 
        message: 'Server configuration error. Please check environment variables.' 
      });
    }

    // Build the authorization URL
    const authUrl = `${EPIC_AUTH_URL}?${queryString.stringify({
      response_type: 'code',
      client_id: process.env.CLIENT_ID,
      redirect_uri: process.env.REDIRECT_URI,
      scope: 'Appointment.Read',
      state: Date.now().toString() // Simple state parameter for security
    })}`;

    // Store state in session for validation when callback occurs
    req.session.authState = Date.now().toString();

    // Redirect to Epic's authorization endpoint
    return res.redirect(authUrl);
  } catch (error) {
    console.error('Error initiating Epic authorization:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to initiate Epic authorization',
      error: error.message
    });
  }
});

/**
 * @route   GET /callback
 * @desc    Handle OAuth callback from Epic
 * @access  Public
 */
router.get('/callback', async (req, res) => {
  try {
    // If mock data mode is enabled, simulate a successful callback
    if (USE_MOCK_DATA) {
      console.log('Using mock data mode - simulating successful callback');
      
      // In mock mode, we'll set up a mock session directly
      const mockAuth = mockData.getAuthResponse();
      req.session.accessToken = mockAuth.access_token;
      req.session.tokenExpiry = Date.now() + (mockAuth.expires_in * 1000);
      
      // Return mock success response
      return res.json({
        success: true,
        message: 'Successfully authenticated with mock Epic FHIR API',
        mockMode: true,
        expiresIn: mockAuth.expires_in
      });
    }
    
    // Regular OAuth flow for real Epic API
    const { code, state, error } = req.query;

    // Check for authorization errors
    if (error) {
      console.error('Authorization error:', error);
      return res.status(400).json({
        success: false,
        message: 'Authorization failed',
        error
      });
    }

    // Verify authorization code and state
    if (!code) {
      return res.status(400).json({
        success: false,
        message: 'Authorization code missing from callback'
      });
    }

    // Verify state parameter matches what we sent (prevents CSRF)
    if (state !== req.session.authState) {
      return res.status(400).json({
        success: false,
        message: 'Invalid state parameter in callback'
      });
    }

    // Verify required environment variables
    if (!process.env.CLIENT_ID || !process.env.CLIENT_SECRET || !process.env.REDIRECT_URI) {
      console.error('Missing required environment variables for token exchange');
      return res.status(500).json({ 
        success: false, 
        message: 'Server configuration error. Please check environment variables.' 
      });
    }

    // Exchange the authorization code for an access token
    const tokenResponse = await axios.post(EPIC_TOKEN_URL, 
      queryString.stringify({
        grant_type: 'authorization_code',
        code,
        redirect_uri: process.env.REDIRECT_URI,
        client_id: process.env.CLIENT_ID,
        client_secret: process.env.CLIENT_SECRET
      }),
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        }
      }
    );

    // Store the access token in the session
    req.session.accessToken = tokenResponse.data.access_token;
    req.session.refreshToken = tokenResponse.data.refresh_token;
    req.session.tokenExpiry = Date.now() + (tokenResponse.data.expires_in * 1000);

    // Redirect to a frontend route or return the token information
    return res.json({
      success: true,
      message: 'Successfully authenticated with Epic FHIR API',
      expiresIn: tokenResponse.data.expires_in
    });
  } catch (error) {
    console.error('Error during Epic callback processing:', error.response?.data || error.message);
    return res.status(500).json({
      success: false,
      message: 'Failed to process Epic authorization callback',
      error: error.response?.data || error.message
    });
  }
});

/**
 * @route   GET /appointment/:id
 * @desc    Fetch a specific appointment by ID from Epic FHIR API
 * @access  Private (requires authentication)
 */
router.get('/appointment/:id', async (req, res) => {
  try {
    // If mock data mode is enabled, we'll skip authentication check for testing
    if (USE_MOCK_DATA) {
      console.log('Using mock data mode - bypassing authentication check for appointment details');
    } else {
      // Check if user is authenticated
      if (!req.session.accessToken) {
        return res.status(401).json({
          success: false,
          message: 'Authentication required. Please login first.',
          redirectTo: '/login'
        });
      }

      // Check if token is expired
      if (req.session.tokenExpiry && req.session.tokenExpiry < Date.now()) {
        return res.status(401).json({
          success: false,
          message: 'Session expired. Please login again.',
          redirectTo: '/login'
        });
      }
    }

    const appointmentId = req.params.id;
    
    // If mock data mode is enabled, return mock appointment data
    if (USE_MOCK_DATA) {
      console.log(`Using mock data mode - returning appointment with ID: ${appointmentId}`);
      
      const mockAppointment = mockData.getAppointmentById(appointmentId);
      
      if (!mockAppointment) {
        return res.status(404).json({
          success: false,
          message: `Appointment with ID ${appointmentId} not found`,
          mockMode: true
        });
      }
      
      return res.json({
        success: true,
        data: mockAppointment,
        mockMode: true
      });
    }
    
    // Make request to Epic FHIR API for real data
    const response = await axios.get(`${EPIC_FHIR_API_URL}/Appointment/${appointmentId}`, {
      headers: {
        'Authorization': `Bearer ${req.session.accessToken}`,
        'Accept': 'application/json'
      }
    });

    // Return the appointment data
    return res.json({
      success: true,
      data: response.data
    });
  } catch (error) {
    console.error('Error fetching appointment data:', error.response?.data || error.message);
    
    // Handle different error types
    if (error.response?.status === 401) {
      return res.status(401).json({
        success: false,
        message: 'Authentication failed or token expired. Please login again.',
        redirectTo: '/login'
      });
    }
    
    if (error.response?.status === 404) {
      return res.status(404).json({
        success: false,
        message: `Appointment with ID ${req.params.id} not found`
      });
    }
    
    return res.status(error.response?.status || 500).json({
      success: false,
      message: 'Failed to fetch appointment data',
      error: error.response?.data || error.message
    });
  }
});

/**
 * @route   GET /appointments
 * @desc    Fetch all appointments for the authenticated user
 * @access  Private (requires authentication)
 */
router.get('/appointments', async (req, res) => {
  try {
    // If mock data mode is enabled, we'll skip authentication check for testing
    if (USE_MOCK_DATA) {
      console.log('Using mock data mode - bypassing authentication check for appointments');
    } else {
      // Check if user is authenticated
      if (!req.session.accessToken) {
        return res.status(401).json({
          success: false,
          message: 'Authentication required. Please login first.',
          redirectTo: '/login'
        });
      }

      // Check if token is expired
      if (req.session.tokenExpiry && req.session.tokenExpiry < Date.now()) {
        return res.status(401).json({
          success: false,
          message: 'Session expired. Please login again.',
          redirectTo: '/login'
        });
      }
    }
    
    // If mock data mode is enabled, return mock appointments data
    if (USE_MOCK_DATA) {
      console.log('Using mock data mode - returning all appointments');
      
      const mockAppointmentsBundle = mockData.getAllAppointments();
      
      return res.json({
        success: true,
        data: mockAppointmentsBundle,
        mockMode: true
      });
    }
    
    // Make request to Epic FHIR API - using the search endpoint for appointments
    const response = await axios.get(`${EPIC_FHIR_API_URL}/Appointment`, {
      headers: {
        'Authorization': `Bearer ${req.session.accessToken}`,
        'Accept': 'application/json'
      },
      // Optional query parameters for filtering appointments
      params: {
        // You can customize these parameters based on your needs
        // For example, to filter by date, status, patient, etc.
        _sort: '-date',
        _count: 10
      }
    });

    // Return the appointments data
    return res.json({
      success: true,
      data: response.data
    });
  } catch (error) {
    console.error('Error fetching appointments data:', error.response?.data || error.message);
    
    // Handle different error types
    if (error.response?.status === 401) {
      return res.status(401).json({
        success: false,
        message: 'Authentication failed or token expired. Please login again.',
        redirectTo: '/login'
      });
    }
    
    return res.status(error.response?.status || 500).json({
      success: false,
      message: 'Failed to fetch appointments data',
      error: error.response?.data || error.message
    });
  }
});

/**
 * @route   GET /check-auth
 * @desc    Check if the user is authenticated with a valid token
 * @access  Public
 */
router.get('/check-auth', (req, res) => {
  // Check if user has an active session with a valid token
  const isAuthenticated = req.session.accessToken && 
    req.session.tokenExpiry && 
    req.session.tokenExpiry > Date.now();
  
  const response = {
    success: true,
    isAuthenticated,
    expiresIn: isAuthenticated ? Math.floor((req.session.tokenExpiry - Date.now()) / 1000) : 0
  };
  
  // If using mock data, add indicator
  if (USE_MOCK_DATA) {
    response.mockMode = true;
  }
  
  return res.json(response);
});

/**
 * @route   GET /logout
 * @desc    Logout and clear session
 * @access  Public
 */
router.get('/logout', (req, res) => {
  // If using mock data, just log the action
  if (USE_MOCK_DATA) {
    console.log('Using mock data mode - simulating logout');
    
    // Still clear the session for consistency
    req.session.destroy(err => {
      if (err) {
        console.error('Error destroying mock session:', err);
      }
    });
    
    return res.json({
      success: true,
      message: 'Successfully logged out (mock mode)',
      mockMode: true
    });
  }
  
  // Regular logout for real API
  req.session.destroy(err => {
    if (err) {
      console.error('Error destroying session:', err);
      return res.status(500).json({
        success: false,
        message: 'Failed to logout properly',
        error: err.message
      });
    }
    
    return res.json({
      success: true,
      message: 'Successfully logged out'
    });
  });
});

export default router;