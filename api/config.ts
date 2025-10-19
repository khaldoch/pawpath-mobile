// Environment configuration for React Native
import Constants from 'expo-constants';

// Get environment variables from Expo Constants
const getEnvVar = (key: string, fallback?: string): string => {
  // Try to get from Expo Constants first
  const expoConfig = Constants.expoConfig;
  if (expoConfig?.extra?.[key]) {
    return expoConfig.extra[key];
  }
  
  // Fallback to process.env (for development)
  if (process.env[key]) {
    return process.env[key];
  }
  
  // Return fallback if provided
  if (fallback) {
    return fallback;
  }
  
  throw new Error(`Environment variable ${key} is not defined`);
};

// API Configuration
export const API_URL = getEnvVar('API_URL', 'http://192.168.1.13:8080/api/v1');

console.log('Config - API_URL:', API_URL); 