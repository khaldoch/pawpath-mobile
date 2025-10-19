// Authentication endpoints
export const AUTH_ENDPOINTS = {
  LOGIN: '/users/login',
  REGISTER: '/users/register',
  LOGOUT: '/users/logout',
  REFRESH_TOKEN: '/auth/refresh-token',
  FORGOT_PASSWORD: '/users/forgot-password',
  RESET_PASSWORD: '/users/reset-password',
  CHANGE_PASSWORD: '/users/change-password',
  VERIFY_EMAIL: '/users/verify-email',
  RESEND_VERIFICATION: '/users/resend-verification',
  PROFILE: '/users/profile',
};

// User management endpoints
export const USER_ENDPOINTS = {
  PROFILE: '/users/profile',
  UPDATE_PROFILE: '/users/profile',
  PREFERENCES_MEASUREMENTS: '/users/preferences/measurements',
  PREFERENCES_NOTIFICATIONS: '/users/preferences/notifications',
  NOTIFICATION_TYPE: (type: string) => `/users/notifications/${type}`,
};

// Pet management endpoints
export const PET_ENDPOINTS = {
  ALL: '/pets',
  PET: (id: string) => `/pets/${id}`,
  CREATE: '/pets',
  UPDATE: (id: string) => `/pets/${id}`,
  BREEDS: (type: string) => `/pets/breeds/${type}`,
};

// Device management endpoints
export const DEVICE_ENDPOINTS = {
  ALL: '/devices',
  POSITIONS: (deviceId: string) => `/devices/${deviceId}/positions`,
  ADMIN_ADD_DEVICE: '/devices/admin/devices',
};

// Geofence management endpoints
export const GEOFENCE_ENDPOINTS = {
  ALL: '/geofences',
  DEVICE_GEOFENCES: (deviceId: string) => `/geofences/device/${deviceId}`,
  CREATE: '/geofences',
  UPDATE: (id: string) => `/geofences/${id}`,
  DELETE: (id: string) => `/geofences/${id}`,
};

// Wellness tracking endpoints
export const WELLNESS_ENDPOINTS = {
  OVERVIEW: (petId: string) => `/wellness/${petId}`,
  HISTORY: (petId: string) => `/wellness/${petId}/history`,
};

// Storage management endpoints
export const STORAGE_ENDPOINTS = {
  UPLOAD_URL: '/storage/upload-url',
};

// Subscription management endpoints
export const SUBSCRIPTION_ENDPOINTS = {
  ALL: '/subscriptions',
  SETUP: '/subscriptions/setup',
  DEVICE_SUBSCRIPTION: (deviceId: string) => `/subscriptions/${deviceId}`,
  WEBHOOK: '/subscriptions/webhook',
};

// Health check endpoints
export const HEALTH_ENDPOINTS = {
  CHECK: '/health',
  STATUS: '/health/status',
  VERSION: '/health/version',
}; 