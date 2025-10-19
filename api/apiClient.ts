import axios, { AxiosInstance, AxiosResponse } from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useUserStore } from '../store/userStore';

// API Response type
export interface ApiResponse<T> {
  data: T | null;
  error?: string;
  status?: number;
  isNetworkError?: boolean;
}

// Create a type that reflects our modified axios instance
// where all responses are automatically unwrapped to response.data
export type CustomApiClient = Omit<AxiosInstance, 'get' | 'post' | 'put' | 'delete' | 'patch'> & {
  get<T = any>(url: string, config?: any): Promise<T>;
  post<T = any>(url: string, data?: any, config?: any): Promise<T>;
  put<T = any>(url: string, data?: any, config?: any): Promise<T>;
  delete<T = any>(url: string, config?: any): Promise<T>;
  patch<T = any>(url: string, data?: any, config?: any): Promise<T>;
};

// Storage keys for tokens
const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  REFRESH_TOKEN: 'refresh_token',
  USER: 'user',
};

// API configuration - Using environment variable
const API_URL = process.env.API_URL || 'http://192.168.1.13:8080/api/v1';

// Ensure API_URL ends with a trailing slash if it doesn't already
const formattedApiUrl = API_URL.endsWith('/') ? API_URL : `${API_URL}/`;

console.log('API URL:', formattedApiUrl); // Log the URL to verify

const apiClient = axios.create({
  baseURL: formattedApiUrl,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000, // 15 seconds timeout
});

// Request interceptor
apiClient.interceptors.request.use(
  async (config) => {
    // Prefer token from Zustand store; fallback to AsyncStorage
    const tokenFromStore = useUserStore.getState().getToken();
    let token: string | null = tokenFromStore || null;
    
    if (!token) {
      token = await AsyncStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
    }

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // Debug: Log the request
    console.log(`API Request [${config.method?.toUpperCase()}] ${config.url}:`, {
      data: config.data,
      headers: config.headers,
      baseURL: config.baseURL,
      fullURL: `${config.baseURL}${config.url}`,
    });
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => {
    // Log successful responses in dev mode
    if (__DEV__) {
      console.log(`API Success [${response.config.method?.toUpperCase()}] ${response.config.url}`);
    }
    return response.data;
  },
  async (error) => {
    const originalRequest = error.config;

    // Log detailed error information
    console.error(`API Error [${originalRequest?.method?.toUpperCase()}] ${originalRequest?.url}:`,
      error.message || 'Unknown error');

    // Check if it's a network error (no response from server)
    if (!error.response) {
      console.error('Network error - server unreachable');
      const errorResponse: ApiResponse<null> = {
        data: null,
        error: 'Network Error - Unable to connect to server',
        isNetworkError: true
      };
      return Promise.reject(errorResponse);
    }

    // Handle token expiration
    if (error.response?.status === 401 && !originalRequest._retry) {
      console.log('Token expired, attempting to refresh...');
      originalRequest._retry = true;

      try {
        const refreshToken = await AsyncStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN);
        if (!refreshToken) {
          throw new Error('No refresh token available');
        }

        const response = await axios.post(`${formattedApiUrl}auth/refresh-token`, {
          refresh_token: refreshToken,
        });

        const { access_token } = response.data;
        await AsyncStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, access_token);
        console.log('Token refreshed successfully');

        originalRequest.headers.Authorization = `Bearer ${access_token}`;
        return apiClient(originalRequest);
      } catch (refreshError) {
        console.error('Token refresh failed:', refreshError);
        // Clear tokens and redirect to login
        await AsyncStorage.multiRemove([
          STORAGE_KEYS.AUTH_TOKEN,
          STORAGE_KEYS.REFRESH_TOKEN,
          STORAGE_KEYS.USER,
        ]);
        throw refreshError;
      }
    }

    // Handle other errors
    const errorResponse: ApiResponse<null> = {
      data: null,
      error: error.response?.data?.message || error.message || 'An error occurred',
      status: error.response?.status
    };

    console.error('API Error details:', errorResponse);
    return Promise.reject(errorResponse);
  }
);

// Export with the custom type
export default apiClient as CustomApiClient; 