# Epic FHIR API Integration

This is a Node.js Express server that integrates with Epic's FHIR API to access appointment data using OAuth 2.0 authentication.

## Features

- OAuth 2.0 authentication with Epic's FHIR API
- Endpoints for fetching appointment data
- Session management for maintaining authentication
- CORS support for frontend integration
- Proper error handling and logging

## Prerequisites

- Node.js 14.x or higher
- Epic FHIR API credentials (client ID, client secret)
- Epic developer account with access to the FHIR API
- Registration in Epic's App Orchard (for production use)

## Environment Variables

This application uses the following environment variables. In Replit, add these to the Secrets panel:

| Variable | Description |
|----------|-------------|
| CLIENT_ID | Your Epic client ID |
| CLIENT_SECRET | Your Epic client secret |
| REDIRECT_URI | The OAuth callback URL |
| EPIC_AUTH_URL | Epic's OAuth authorization URL |
| EPIC_TOKEN_URL | Epic's OAuth token URL |
| EPIC_FHIR_API_URL | Epic's FHIR API base URL |
| FRONTEND_URL | Your frontend application URL (for CORS) |
| SESSION_SECRET | Secret for signing session cookies |
| PORT | Port to run the server on (defaults to 3001) |
| NODE_ENV | Environment mode (development/production) |

## Installation

1. Clone this repository
2. Install dependencies:
   ```
   npm install
   ```
3. Create a `.env` file based on `.env.example` or set up environment variables in Replit Secrets
4. Start the server:
   ```
   npm start
   ```

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/epic/login` | GET | Redirects to Epic's OAuth login |
| `/api/epic/callback` | GET | Handles Epic's OAuth callback |
| `/api/epic/appointment/:id` | GET | Gets a specific appointment by ID |
| `/api/epic/appointments` | GET | Gets all appointments for the user |
| `/api/epic/check-auth` | GET | Checks if user is authenticated |
| `/api/epic/logout` | GET | Logs out and clears session |

## Using with a Frontend Application

### Example using React with Axios

```javascript
import axios from 'axios';

const API_URL = 'http://localhost:3001/api/epic';

// Configure axios to include credentials (cookies)
axios.defaults.withCredentials = true;

// Login with Epic
const loginWithEpic = () => {
  window.location.href = `${API_URL}/login`;
};

// Check authentication status
const checkAuthStatus = async () => {
  try {
    const response = await axios.get(`${API_URL}/check-auth`);
    return response.data.isAuthenticated;
  } catch (error) {
    console.error('Error checking auth status:', error);
    return false;
  }
};

// Get a specific appointment
const getAppointment = async (appointmentId) => {
  try {
    const response = await axios.get(`${API_URL}/appointment/${appointmentId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching appointment:', error);
    throw error;
  }
};

// Get all appointments
const getAppointments = async () => {
  try {
    const response = await axios.get(`${API_URL}/appointments`);
    return response.data;
  } catch (error) {
    console.error('Error fetching appointments:', error);
    throw error;
  }
};

// Logout
const logout = async () => {
  try {
    await axios.get(`${API_URL}/logout`);
  } catch (error) {
    console.error('Error logging out:', error);
  }
};
```

## Security Considerations

- Always use HTTPS in production
- Securely store client secrets in environment variables
- Validate state parameter in OAuth callback to prevent CSRF attacks
- Use secure session cookies in production (configured automatically)
- Implement proper error handling and logging

## Epic FHIR API Documentation

For more information on Epic's FHIR API, refer to the official documentation:
- [Epic FHIR API Documentation](https://fhir.epic.com/Documentation)
- [Epic App Orchard](https://apporchard.epic.com/)

## License

This project is for demonstration purposes. Use in accordance with Epic's API Terms of Service.