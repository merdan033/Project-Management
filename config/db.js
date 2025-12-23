/**
 * Database Configuration Module
 * 
 * This module handles the MongoDB database connection using Mongoose ODM.
 * It provides a reusable connection function that can be called from the main server file.
 * 
 * Features:
 * - Environment-based configuration
 * - Connection error handling
 * - Connection state management
 * - Graceful connection handling
 */

import mongoose from 'mongoose';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

/**
 * MongoDB Connection URI
 * 
 * Retrieves the connection string from environment variables.
 * Supports both local MongoDB and MongoDB Atlas cloud database.
 * 
 * Format examples:
 * - Local: mongodb://localhost:27017/project-management
 * - Atlas: mongodb+srv://username:password@cluster.mongodb.net/database-name
 */
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/project-management';

/**
 * Mongoose Connection Options
 * 
 * These options configure how Mongoose connects to MongoDB:
 * - bufferCommands: Disable mongoose buffering (fail fast if not connected)
 * - bufferMaxEntries: Disable mongoose buffering for max entries
 */
const mongooseOptions = {
  // Disable mongoose's deprecated options
  useNewUrlParser: true,
  useUnifiedTopology: true,
  // Connection pool settings
  maxPoolSize: 10, // Maximum number of connections in the pool
  serverSelectionTimeoutMS: 5000, // How long to wait for server selection
  socketTimeoutMS: 45000, // How long to wait for socket operations
};

/**
 * Connect to MongoDB Database
 * 
 * This function establishes a connection to MongoDB using Mongoose.
 * It handles connection events (success, error, disconnection) and provides
 * appropriate logging for each event.
 * 
 * @returns {Promise<void>} Promise that resolves when connection is established
 * @throws {Error} If connection fails or MongoDB URI is invalid
 * 
 * @example
 * import connectDB from './config/db.js';
 * await connectDB();
 */
const connectDB = async () => {
  try {
    // Check if MongoDB URI is provided
    if (!MONGODB_URI) {
      throw new Error('MONGODB_URI is not defined in environment variables');
    }

    // Attempt to connect to MongoDB
    const conn = await mongoose.connect(MONGODB_URI, mongooseOptions);

    // Log successful connection
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    console.log(`📊 Database: ${conn.connection.name}`);

    // Handle connection events
    mongoose.connection.on('error', (err) => {
      console.error('❌ MongoDB connection error:', err.message);
    });

    mongoose.connection.on('disconnected', () => {
      console.warn('⚠️  MongoDB disconnected. Attempting to reconnect...');
    });

    mongoose.connection.on('reconnected', () => {
      console.log('✅ MongoDB reconnected successfully');
    });

    // Handle application termination
    process.on('SIGINT', async () => {
      await mongoose.connection.close();
      console.log('MongoDB connection closed due to application termination');
      process.exit(0);
    });

  } catch (error) {
    // Log detailed error information
    console.error('❌ MongoDB connection failed:', error.message);
    
    // Provide helpful error messages based on error type
    if (error.name === 'MongoServerSelectionError') {
      console.error('💡 Tip: Make sure MongoDB is running locally or check your Atlas connection string');
    } else if (error.name === 'MongooseError') {
      console.error('💡 Tip: Check your MONGODB_URI in the .env file');
    }
    
    // Exit process with failure code
    // In production, you might want to retry instead of exiting
    process.exit(1);
  }
};

/**
 * Get Database Connection Status
 * 
 * Utility function to check the current state of the database connection.
 * Useful for health checks and monitoring.
 * 
 * @returns {Object} Connection status information
 */
export const getConnectionStatus = () => {
  const state = mongoose.connection.readyState;
  const states = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting'
  };

  return {
    state: states[state] || 'unknown',
    readyState: state,
    isConnected: state === 1,
    host: mongoose.connection.host,
    name: mongoose.connection.name
  };
};

/**
 * Close Database Connection
 * 
 * Gracefully closes the MongoDB connection.
 * Useful for testing or when you need to explicitly close the connection.
 * 
 * @returns {Promise<void>}
 */
export const closeDB = async () => {
  try {
    await mongoose.connection.close();
    console.log('MongoDB connection closed');
  } catch (error) {
    console.error('Error closing MongoDB connection:', error.message);
    throw error;
  }
};

// Export the main connection function as default
export default connectDB;

