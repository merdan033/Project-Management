/**
 * Project Management App - Main Server File
 * 
 * This file serves as the entry point for the Express application.
 * It initializes the server, loads environment variables, and sets up
 * basic middleware and routes.
 */

// Import required modules
import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';

// Load environment variables from .env file
// This allows us to keep sensitive configuration data separate from code
dotenv.config();

// Initialize Express application
// Express is a web framework for Node.js that simplifies server creation
const app = express();

// Get port from environment variables, default to 3000 if not specified
// Using environment variables makes the app configurable for different environments
const PORT = process.env.PORT || 3000;

// Middleware: Parse incoming JSON requests
// This allows the server to automatically parse JSON data from request bodies
app.use(express.json());

// Middleware: Parse URL-encoded data (form submissions)
// Extended: true allows parsing of rich objects and arrays
app.use(express.urlencoded({ extended: true }));

/**
 * Root Route Handler
 * GET /
 * 
 * Purpose: Health check endpoint to verify the server is running
 * Returns: JSON response with server status message
 * 
 * @route GET /
 * @returns {Object} JSON object with message indicating server is running
 */
app.get('/', (req, res) => {
  // Send success response with status code 200 (OK)
  res.status(200).json({
    message: 'Server running',
    status: 'success',
    timestamp: new Date().toISOString()
  });
});

/**
 * Error Handling Middleware
 * 
 * Purpose: Catch and handle any unhandled errors in the application
 * This middleware should be placed after all routes
 * 
 * @param {Error} err - The error object
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware function
 */
app.use((err, req, res, next) => {
  // Log error for debugging (in production, use a proper logging service)
  console.error('Error:', err.message);
  
  // Send error response with status code 500 (Internal Server Error)
  res.status(500).json({
    message: 'Internal Server Error',
    error: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
  });
});

/**
 * 404 Handler - Catch-all route for undefined endpoints
 * 
 * Purpose: Handle requests to routes that don't exist
 * This should be placed after all defined routes but before error handler
 */
app.use((req, res) => {
  res.status(404).json({
    message: 'Route not found',
    path: req.originalUrl
  });
});

/**
 * Start Server
 * 
 * Purpose: Initialize the server, connect to database, and listen on the specified port
 * The server will connect to MongoDB first, then start listening for HTTP requests
 * 
 * This async function ensures the database connection is established before
 * accepting incoming requests, preventing errors from unhandled database operations.
 */
const startServer = async () => {
  try {
    // Connect to MongoDB database
    // This must complete before the server starts accepting requests
    await connectDB();

    // Start Express server only after database connection is established
    app.listen(PORT, () => {
      console.log(`🚀 Server is running on http://localhost:${PORT}`);
      console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
      console.log(`📅 Started at: ${new Date().toISOString()}`);
    });
  } catch (error) {
    // If database connection fails, the server won't start
    // This prevents the app from running in an invalid state
    console.error('❌ Failed to start server:', error.message);
    process.exit(1);
  }
};

// Initialize the server
startServer();

// Export the app for potential use in tests or other modules
export default app;

