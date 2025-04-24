import { getAllAppointments, getAppointmentById, getAuthResponse } from "../epic-fhir-integration/mockData.js";
import dotenv from "dotenv";
dotenv.config();

// Check if we should use mock data
const useMockData = process.env.USE_MOCK_DATA === "true";

// Function to check EPIC API configuration
export const checkConfig = (req, res) => {
  try {
    const config = {
      useMockData,
      epicTokenUrl: process.env.EPIC_TOKEN_URL || "Not configured",
      epicAuthUrl: process.env.EPIC_AUTH_URL || "Not configured",
      epicApiUrl: process.env.EPIC_FHIR_API_URL || "Not configured",
      clientId: process.env.CLIENT_ID ? "Configured" : "Not configured",
      clientSecret: process.env.CLIENT_SECRET ? "Configured" : "Not configured",
      redirectUri: process.env.REDIRECT_URI || "Not configured"
    };
    
    return res.json({
      success: true,
      config,
      message: useMockData 
        ? "Using mock data for EPIC FHIR API" 
        : "Using real EPIC FHIR API connection"
    });
  } catch (error) {
    console.error("Error checking configuration:", error);
    return res.status(500).json({
      success: false,
      error: "Failed to check Epic FHIR API configuration"
    });
  }
};

// Function to handle Epic OAuth login
export const login = (req, res) => {
  if (useMockData) {
    console.log("⚙️ Using mock authentication - bypassing Epic OAuth flow");
    // In mock mode, we'll redirect back to the app directly
    req.session.epicAuth = {
      authenticated: true,
      accessToken: "mock_access_token_for_development",
      expiresAt: Date.now() + 3600 * 1000, // 1 hour from now
      tokenResponse: getAuthResponse()
    };
    
    return res.status(200).json({
      success: true,
      message: "Authenticated with mock credentials",
      isAuthenticated: true
    });
  }
  
  try {
    // In real mode, we need to redirect to Epic's OAuth login page
    if (!process.env.EPIC_AUTH_URL || !process.env.CLIENT_ID || !process.env.REDIRECT_URI) {
      return res.status(400).json({
        success: false,
        message: "Epic FHIR API not configured properly. Please check environment variables."
      });
    }
    
    // Create state parameter to prevent CSRF
    const state = Date.now().toString();
    req.session.epicAuthState = state;
    
    // Construct the authorization URL
    const authUrl = new URL(process.env.EPIC_AUTH_URL);
    authUrl.searchParams.append("response_type", "code");
    authUrl.searchParams.append("client_id", process.env.CLIENT_ID);
    authUrl.searchParams.append("redirect_uri", process.env.REDIRECT_URI);
    authUrl.searchParams.append("state", state);
    authUrl.searchParams.append("scope", "Appointment.Read");
    
    return res.redirect(authUrl.toString());
  } catch (error) {
    console.error("❌ Error initiating Epic OAuth flow:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to initiate Epic OAuth flow"
    });
  }
};

// Function to handle Epic OAuth callback
export const callback = async (req, res) => {
  if (useMockData) {
    console.log("⚙️ Using mock callback handling - bypassing Epic OAuth flow");
    return res.redirect("/");
  }
  
  try {
    const { code, state } = req.query;
    
    // Verify state parameter to prevent CSRF
    if (state !== req.session.epicAuthState) {
      return res.status(400).json({
        success: false,
        message: "Invalid state parameter"
      });
    }
    
    // Exchange code for token
    const tokenResponse = await fetch(process.env.EPIC_TOKEN_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body: new URLSearchParams({
        grant_type: "authorization_code",
        code,
        redirect_uri: process.env.REDIRECT_URI,
        client_id: process.env.CLIENT_ID,
        client_secret: process.env.CLIENT_SECRET
      })
    });
    
    const tokenData = await tokenResponse.json();
    
    if (!tokenResponse.ok) {
      console.error("❌ Error exchanging code for token:", tokenData);
      return res.status(400).json({
        success: false,
        message: "Failed to exchange code for token"
      });
    }
    
    // Store token in session
    req.session.epicAuth = {
      authenticated: true,
      accessToken: tokenData.access_token,
      expiresAt: Date.now() + tokenData.expires_in * 1000,
      tokenResponse: tokenData
    };
    
    // Redirect back to the app
    return res.redirect("/");
  } catch (error) {
    console.error("❌ Error handling Epic OAuth callback:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to handle Epic OAuth callback"
    });
  }
};

// Function to check authentication status
export const checkAuth = (req, res) => {
  // Check if we are authenticated
  const isAuthenticated = !!(req.session.epicAuth && req.session.epicAuth.authenticated);
  
  // Check if token is expired
  let isExpired = false;
  if (isAuthenticated && req.session.epicAuth.expiresAt) {
    isExpired = Date.now() > req.session.epicAuth.expiresAt;
  }
  
  return res.json({
    success: true,
    isAuthenticated: isAuthenticated && !isExpired,
    useMockData,
    expiresAt: req.session.epicAuth?.expiresAt
  });
};

// Function to get all appointments
export const getAppointments = async (req, res) => {
  try {
    if (useMockData) {
      console.log("⚙️ Using mock appointment data");
      const mockData = getAllAppointments();
      return res.json({
        success: true,
        data: mockData,
        message: "Mock appointment data retrieved successfully"
      });
    }
    
    // Check if user is authenticated
    if (!req.session.epicAuth || !req.session.epicAuth.authenticated) {
      return res.status(401).json({
        success: false,
        message: "Not authenticated with Epic FHIR API"
      });
    }
    
    // Check if token is expired
    if (req.session.epicAuth.expiresAt && Date.now() > req.session.epicAuth.expiresAt) {
      return res.status(401).json({
        success: false,
        message: "Epic FHIR API token has expired"
      });
    }
    
    // Use the token to fetch appointments
    const response = await fetch(`${process.env.EPIC_FHIR_API_URL}/Appointment`, {
      headers: {
        Authorization: `Bearer ${req.session.epicAuth.accessToken}`
      }
    });
    
    if (!response.ok) {
      console.error(`❌ Error fetching Epic appointments: ${response.status} ${response.statusText}`);
      return res.status(response.status).json({
        success: false,
        message: `Failed to fetch appointments: ${response.statusText}`
      });
    }
    
    const data = await response.json();
    return res.json({
      success: true,
      data,
      message: "Appointments retrieved successfully"
    });
  } catch (error) {
    console.error("❌ Error fetching Epic appointments:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch appointments"
    });
  }
};

// Function to get a specific appointment by ID
export const getAppointment = async (req, res) => {
  try {
    const { id } = req.params;
    
    if (useMockData) {
      console.log(`⚙️ Using mock appointment data for ID: ${id}`);
      const appointment = getAppointmentById(id);
      
      if (!appointment) {
        return res.status(404).json({
          success: false,
          message: `Appointment with ID ${id} not found`
        });
      }
      
      return res.json({
        success: true,
        data: appointment,
        message: "Mock appointment retrieved successfully"
      });
    }
    
    // Check if user is authenticated
    if (!req.session.epicAuth || !req.session.epicAuth.authenticated) {
      return res.status(401).json({
        success: false,
        message: "Not authenticated with Epic FHIR API"
      });
    }
    
    // Check if token is expired
    if (req.session.epicAuth.expiresAt && Date.now() > req.session.epicAuth.expiresAt) {
      return res.status(401).json({
        success: false,
        message: "Epic FHIR API token has expired"
      });
    }
    
    // Use the token to fetch the appointment
    const response = await fetch(`${process.env.EPIC_FHIR_API_URL}/Appointment/${id}`, {
      headers: {
        Authorization: `Bearer ${req.session.epicAuth.accessToken}`
      }
    });
    
    if (!response.ok) {
      console.error(`❌ Error fetching Epic appointment: ${response.status} ${response.statusText}`);
      return res.status(response.status).json({
        success: false,
        message: `Failed to fetch appointment: ${response.statusText}`
      });
    }
    
    const data = await response.json();
    return res.json({
      success: true,
      data,
      message: "Appointment retrieved successfully"
    });
  } catch (error) {
    console.error("❌ Error fetching Epic appointment:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch appointment"
    });
  }
};

// Function to handle logout
export const logout = (req, res) => {
  // Clear Epic auth data from session
  delete req.session.epicAuth;
  delete req.session.epicAuthState;
  
  return res.json({
    success: true,
    message: "Logged out from Epic FHIR API"
  });
};