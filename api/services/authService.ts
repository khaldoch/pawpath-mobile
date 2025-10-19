import apiClient from '../apiClient';
import { AUTH_ENDPOINTS, USER_ENDPOINTS } from '../endpoints';
import { ApiResponse } from '../apiClient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useUserStore } from '../../store/userStore';

// Types for authentication requests and responses
export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  expires_in: number;
}

export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

export interface RegisterResponse {
  message: string;
  userId: number;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ForgotPasswordResponse {
  message: string;
}

export interface ResetPasswordRequest {
  email: string;
  code: string;
  newPassword: string;
}

export interface ResetPasswordResponse {
  message: string;
}

export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
}

export interface ChangePasswordResponse {
  message: string;
}

export interface VerifyEmailRequest {
  email: string;
  verificationCode: string;
}

export interface VerifyEmailResponse {
  message: string;
}

export interface ResendVerificationRequest {
  email: string;
}

export interface ResendVerificationResponse {
  message: string;
}

export interface UserProfile {
  id: number;
  email: string;
  name: string;
  phone?: string;
  emailVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface UpdateProfileRequest {
  name?: string;
  phone?: string;
}

export interface UpdateProfileResponse {
  message: string;
  user: {
    id: number;
    name: string;
    phone?: string;
  };
}

// User preference types
export interface MeasurementPreferences {
  measurementSystem: 'METRIC' | 'IMPERIAL';
  updatedAt: string;
}

export interface UpdateMeasurementPreferencesRequest {
  measurementSystem: 'METRIC' | 'IMPERIAL';
}

export interface UpdateMeasurementPreferencesResponse {
  message: string;
  measurementSystem: 'METRIC' | 'IMPERIAL';
}

export interface NotificationPreferences {
  emailNotifications: boolean;
  pushNotifications: boolean;
  smsNotifications: boolean;
}

export interface UpdateNotificationPreferencesRequest {
  emailNotifications?: boolean;
  pushNotifications?: boolean;
  smsNotifications?: boolean;
}

export interface UpdateNotificationPreferencesResponse {
  message: string;
  preferences: NotificationPreferences;
}

export interface UpdateNotificationTypeRequest {
  enabled: boolean;
}

export interface UpdateNotificationTypeResponse {
  message: string;
  type: string;
  enabled: boolean;
}

/**
 * Authentication Service
 * Handles all user authentication and profile management operations
 */
export class AuthService {
  /**
   * User login with email and password
   */
  static async login(credentials: LoginRequest): Promise<ApiResponse<LoginResponse>> {
    try {
      const response = await apiClient.post<LoginResponse>(AUTH_ENDPOINTS.LOGIN, credentials);
      
      // Store the token in AsyncStorage
      if (response.token) {
        await AsyncStorage.setItem('auth_token', response.token);
        // Also persist in Zustand store for immediate header injection
        useUserStore.getState().addAuth({ token: response.token, expires_in: response.expires_in });
      }
      
      return { data: response };
    } catch (error: any) {
      // Handle the ApiResponse error format from apiClient
      if (error.error) {
        return { data: null, error: error.error };
      }
      // Fallback for other error types
      return { data: null, error: error.message || 'An error occurred during login' };
    }
  }

  /**
   * User registration with email verification
   */
  static async register(userData: RegisterRequest): Promise<ApiResponse<RegisterResponse>> {
    try {
      // Debug: Log the data being sent to API
      console.log('AuthService.register - sending data:', {
        email: userData.email,
        password: userData.password ? '[HIDDEN]' : 'undefined',
        firstName: userData.firstName,
        lastName: userData.lastName,
      });
      
      // Send data with camelCase field names as expected by the API
      const requestData = {
        email: userData.email,
        password: userData.password,
        firstName: userData.firstName,
        lastName: userData.lastName,
      };
      
      console.log('AuthService.register - sending camelCase data:', {
        email: requestData.email,
        password: requestData.password ? '[HIDDEN]' : 'undefined',
        firstName: requestData.firstName,
        lastName: requestData.lastName,
      });
      
      const response = await apiClient.post<RegisterResponse>(AUTH_ENDPOINTS.REGISTER, requestData);
      return { data: response };
    } catch (error: any) {
      // Debug: Log the error
      console.log('AuthService.register - error:', error);
      
      // Handle the ApiResponse error format from apiClient
      if (error.error) {
        return { data: null, error: error.error };
      }
      // Fallback for other error types
      return { data: null, error: error.message || 'An error occurred during registration' };
    }
  }

  /**
   * User logout
   */
  static async logout(): Promise<ApiResponse<{ message: string }>> {
    try {
      const response = await apiClient.post<{ message: string }>(AUTH_ENDPOINTS.LOGOUT);
      return { data: response };
    } catch (error: any) {
      // Handle the ApiResponse error format from apiClient
      if (error.error) {
        return { data: null, error: error.error };
      }
      // Fallback for other error types
      return { data: null, error: error.message || 'An error occurred during logout' };
    }
  }

  /**
   * Refresh authentication token
   */
  static async refreshToken(refreshToken: string): Promise<ApiResponse<{ access_token: string }>> {
    try {
      const response = await apiClient.post<{ access_token: string }>(AUTH_ENDPOINTS.REFRESH_TOKEN, {
        refresh_token: refreshToken,
      });
      return { data: response };
    } catch (error: any) {
      // Handle the ApiResponse error format from apiClient
      if (error.error) {
        return { data: null, error: error.error };
      }
      // Fallback for other error types
      return { data: null, error: error.message || 'An error occurred during token refresh' };
    }
  }

  /**
   * Initiate password reset process
   */
  static async forgotPassword(email: string): Promise<ApiResponse<ForgotPasswordResponse>> {
    try {
      const response = await apiClient.post<ForgotPasswordResponse>(AUTH_ENDPOINTS.FORGOT_PASSWORD, {
        email,
      });
      return { data: response };
    } catch (error: any) {
      // Handle the ApiResponse error format from apiClient
      if (error.error) {
        return { data: null, error: error.error };
      }
      // Fallback for other error types
      return { data: null, error: error.message || 'An error occurred during password reset' };
    }
  }

  /**
   * Reset password using verification code
   */
  static async resetPassword(resetData: ResetPasswordRequest): Promise<ApiResponse<ResetPasswordResponse>> {
    try {
      const response = await apiClient.post<ResetPasswordResponse>(AUTH_ENDPOINTS.RESET_PASSWORD, resetData);
      return { data: response };
    } catch (error: any) {
      // Handle the ApiResponse error format from apiClient
      if (error.error) {
        return { data: null, error: error.error };
      }
      // Fallback for other error types
      return { data: null, error: error.message || 'An error occurred during password reset' };
    }
  }

  /**
   * Change password for authenticated user
   */
  static async changePassword(passwordData: ChangePasswordRequest): Promise<ApiResponse<ChangePasswordResponse>> {
    try {
      const response = await apiClient.put<ChangePasswordResponse>(AUTH_ENDPOINTS.CHANGE_PASSWORD, passwordData);
      return { data: response };
    } catch (error: any) {
      // Handle the ApiResponse error format from apiClient
      if (error.error) {
        return { data: null, error: error.error };
      }
      // Fallback for other error types
      return { data: null, error: error.message || 'An error occurred during password change' };
    }
  }

  /**
   * Verify email address with verification code
   */
  static async verifyEmail(verifyData: VerifyEmailRequest): Promise<ApiResponse<VerifyEmailResponse>> {
    try {
      console.log('AuthService.verifyEmail - sending data:', {
        email: verifyData.email,
        verificationCode: verifyData.verificationCode,
        codeLength: verifyData.verificationCode?.length
      });
      
      const response = await apiClient.post<VerifyEmailResponse>(AUTH_ENDPOINTS.VERIFY_EMAIL, verifyData);
      console.log('AuthService.verifyEmail - success response:', response);
      return { data: response };
    } catch (error: any) {
      console.log('AuthService.verifyEmail - error:', error);
      // Handle the ApiResponse error format from apiClient
      if (error.error) {
        return { data: null, error: error.error };
      }
      // Fallback for other error types
      return { data: null, error: error.message || 'An error occurred during email verification' };
    }
  }

  /**
   * Resend email verification code
   */
  static async resendVerification(email: string): Promise<ApiResponse<ResendVerificationResponse>> {
    try {
      const response = await apiClient.post<ResendVerificationResponse>(AUTH_ENDPOINTS.RESEND_VERIFICATION, {
        email,
      });
      return { data: response };
    } catch (error: any) {
      // Handle the ApiResponse error format from apiClient
      if (error.error) {
        return { data: null, error: error.error };
      }
      // Fallback for other error types
      return { data: null, error: error.message || 'An error occurred while resending verification' };
    }
  }

  /**
   * Get user profile information
   */
  static async getProfile(): Promise<ApiResponse<UserProfile>> {
    try {
      const response = await apiClient.get<UserProfile>(AUTH_ENDPOINTS.PROFILE);
      return { data: response };
    } catch (error: any) {
      // Handle the ApiResponse error format from apiClient
      if (error.error) {
        return { data: null, error: error.error };
      }
      // Fallback for other error types
      return { data: null, error: error.message || 'An error occurred while fetching profile' };
    }
  }

  /**
   * Update user profile information
   */
  static async updateProfile(profileData: UpdateProfileRequest): Promise<ApiResponse<UpdateProfileResponse>> {
    try {
      const response = await apiClient.put<UpdateProfileResponse>(AUTH_ENDPOINTS.PROFILE, profileData);
      return { data: response };
    } catch (error: any) {
      // Handle the ApiResponse error format from apiClient
      if (error.error) {
        return { data: null, error: error.error };
      }
      // Fallback for other error types
      return { data: null, error: error.message || 'An error occurred while updating profile' };
    }
  }

  /**
   * Get user's measurement system preferences
   */
  static async getMeasurementPreferences(): Promise<ApiResponse<MeasurementPreferences>> {
    try {
      const response = await apiClient.get<MeasurementPreferences>(USER_ENDPOINTS.PREFERENCES_MEASUREMENTS);
      return { data: response };
    } catch (error: any) {
      // Handle the ApiResponse error format from apiClient
      if (error.error) {
        return { data: null, error: error.error };
      }
      // Fallback for other error types
      return { data: null, error: error.message || 'An error occurred while fetching measurement preferences' };
    }
  }

  /**
   * Update measurement system preferences
   */
  static async updateMeasurementPreferences(
    preferences: UpdateMeasurementPreferencesRequest
  ): Promise<ApiResponse<UpdateMeasurementPreferencesResponse>> {
    try {
      const response = await apiClient.put<UpdateMeasurementPreferencesResponse>(
        USER_ENDPOINTS.PREFERENCES_MEASUREMENTS, 
        preferences
      );
      return { data: response };
    } catch (error: any) {
      // Handle the ApiResponse error format from apiClient
      if (error.error) {
        return { data: null, error: error.error };
      }
      // Fallback for other error types
      return { data: null, error: error.message || 'An error occurred while updating measurement preferences' };
    }
  }

  /**
   * Update notification preferences globally
   */
  static async updateNotificationPreferences(
    preferences: UpdateNotificationPreferencesRequest
  ): Promise<ApiResponse<UpdateNotificationPreferencesResponse>> {
    try {
      const response = await apiClient.put<UpdateNotificationPreferencesResponse>(
        USER_ENDPOINTS.PREFERENCES_NOTIFICATIONS, 
        preferences
      );
      return { data: response };
    } catch (error: any) {
      // Handle the ApiResponse error format from apiClient
      if (error.error) {
        return { data: null, error: error.error };
      }
      // Fallback for other error types
      return { data: null, error: error.message || 'An error occurred while updating notification preferences' };
    }
  }

  /**
   * Update specific notification type settings
   */
  static async updateNotificationType(
    type: string, 
    request: UpdateNotificationTypeRequest
  ): Promise<ApiResponse<UpdateNotificationTypeResponse>> {
    try {
      const response = await apiClient.put<UpdateNotificationTypeResponse>(
        USER_ENDPOINTS.NOTIFICATION_TYPE(type), 
        request
      );
      return { data: response };
    } catch (error: any) {
      // Handle the ApiResponse error format from apiClient
      if (error.error) {
        return { data: null, error: error.error };
      }
      // Fallback for other error types
      return { data: null, error: error.message || 'An error occurred while updating notification type' };
    }
  }
}

export default AuthService; 