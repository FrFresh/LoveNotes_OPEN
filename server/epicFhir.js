/**
 * Epic FHIR API Integration
 * 
 * This file handles the connection to Epic's FHIR API with OAuth 2.0
 * for accessing patient appointment data.
 * 
 * Supports mock data mode for development and testing.
 */

import express from 'express';
import {
  checkConfig,
  login,
  callback,
  checkAuth,
  getAppointments,
  getAppointment,
  logout
} from './epicController.js';

const router = express.Router();

/**
 * @route   GET /status
 * @desc    Display the status of the API and configuration
 * @access  Public
 */
router.get('/status', checkConfig);

/**
 * @route   GET /login
 * @desc    Redirect to Epic's OAuth login page
 * @access  Public
 */
router.get('/login', login);

/**
 * @route   GET /callback
 * @desc    Handle OAuth callback from Epic
 * @access  Public
 */
router.get('/callback', callback);

/**
 * @route   GET /appointment/:id
 * @desc    Fetch a specific appointment by ID from Epic FHIR API
 * @access  Private (requires authentication)
 */
router.get('/appointment/:id', getAppointment);

/**
 * @route   GET /appointments
 * @desc    Fetch all appointments for the authenticated user
 * @access  Private (requires authentication)
 */
router.get('/appointments', getAppointments);

/**
 * @route   GET /check-auth
 * @desc    Check if the user is authenticated with a valid token
 * @access  Public
 */
router.get('/check-auth', checkAuth);

/**
 * @route   GET /logout
 * @desc    Logout and clear session
 * @access  Public
 */
router.get('/logout', logout);

export default router;