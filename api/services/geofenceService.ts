import apiClient from '../apiClient';
import { GEOFENCE_ENDPOINTS } from '../endpoints';
import { ApiResponse } from '../apiClient';

// Types for geofence management requests and responses
export interface Geofence {
  id: number;
  name: string;
  description: string;
  latitude: number;
  longitude: number;
  radius: number;
  type: 'CIRCLE' | 'POLYGON';
  devices: {
    deviceId: string;
    petName: string;
  }[];
  notifications: {
    entry: boolean;
    exit: boolean;
  };
  createdAt: string;
  updatedAt: string;
}

export interface CreateGeofenceRequest {
  name: string;
  description: string;
  latitude: number;
  longitude: number;
  radius: number;
  type: 'CIRCLE' | 'POLYGON';
  deviceIds: string[];
  notifications: {
    entry: boolean;
    exit: boolean;
  };
}

export interface CreateGeofenceResponse {
  message: string;
  geofence: Geofence;
}

export interface UpdateGeofenceRequest {
  name?: string;
  description?: string;
  radius?: number;
  notifications?: {
    entry: boolean;
    exit: boolean;
  };
}

export interface UpdateGeofenceResponse {
  message: string;
  geofence: {
    id: number;
    name: string;
    description: string;
    latitude: number;
    longitude: number;
    radius: number;
    type: 'CIRCLE' | 'POLYGON';
    notifications: {
      entry: boolean;
      exit: boolean;
    };
    updatedAt: string;
  };
}

export interface DeleteGeofenceResponse {
  message: string;
}

/**
 * Geofence Management Service
 * Handles virtual boundaries for pet monitoring and location-based alerts
 */
export class GeofenceService {
  /**
   * Get all geofences created by the user
   */
  static async getAllGeofences(): Promise<ApiResponse<Geofence[]>> {
    try {
      const response = await apiClient.get<Geofence[]>(GEOFENCE_ENDPOINTS.ALL);
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Get geofences associated with a specific device
   */
  static async getDeviceGeofences(deviceId: string): Promise<ApiResponse<Geofence[]>> {
    try {
      const response = await apiClient.get<Geofence[]>(GEOFENCE_ENDPOINTS.DEVICE_GEOFENCES(deviceId));
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Create a new geofence and associate with devices
   */
  static async createGeofence(geofenceData: CreateGeofenceRequest): Promise<ApiResponse<CreateGeofenceResponse>> {
    try {
      const response = await apiClient.post<CreateGeofenceResponse>(GEOFENCE_ENDPOINTS.CREATE, geofenceData);
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Update geofence properties and settings
   */
  static async updateGeofence(
    geofenceId: string, 
    geofenceData: UpdateGeofenceRequest
  ): Promise<ApiResponse<UpdateGeofenceResponse>> {
    try {
      const response = await apiClient.put<UpdateGeofenceResponse>(
        GEOFENCE_ENDPOINTS.UPDATE(geofenceId), 
        geofenceData
      );
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Remove geofence and its associations
   */
  static async deleteGeofence(geofenceId: string): Promise<ApiResponse<DeleteGeofenceResponse>> {
    try {
      const response = await apiClient.delete<DeleteGeofenceResponse>(GEOFENCE_ENDPOINTS.DELETE(geofenceId));
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Get geofence by ID
   */
  static async getGeofence(geofenceId: string): Promise<ApiResponse<Geofence>> {
    try {
      const response = await apiClient.get<Geofence>(`/geofences/${geofenceId}`);
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Add device to existing geofence
   */
  static async addDeviceToGeofence(
    geofenceId: string, 
    deviceId: string
  ): Promise<ApiResponse<{ message: string }>> {
    try {
      const response = await apiClient.post<{ message: string }>(
        `/geofences/${geofenceId}/devices`, 
        { deviceId }
      );
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Remove device from geofence
   */
  static async removeDeviceFromGeofence(
    geofenceId: string, 
    deviceId: string
  ): Promise<ApiResponse<{ message: string }>> {
    try {
      const response = await apiClient.delete<{ message: string }>(
        `/geofences/${geofenceId}/devices/${deviceId}`
      );
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Get geofence events (entry/exit notifications)
   */
  static async getGeofenceEvents(
    geofenceId: string,
    startDate?: string,
    endDate?: string
  ): Promise<ApiResponse<{
    events: {
      id: number;
      deviceId: string;
      petName: string;
      eventType: 'ENTRY' | 'EXIT';
      timestamp: string;
      location: {
        latitude: number;
        longitude: number;
      };
    }[];
  }>> {
    try {
      const params = new URLSearchParams();
      if (startDate) params.append('startDate', startDate);
      if (endDate) params.append('endDate', endDate);
      
      const response = await apiClient.get<{
        events: {
          id: number;
          deviceId: string;
          petName: string;
          eventType: 'ENTRY' | 'EXIT';
          timestamp: string;
          location: {
            latitude: number;
            longitude: number;
          };
        }[];
      }>(`/geofences/${geofenceId}/events?${params.toString()}`);
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Test if a location is inside a geofence
   */
  static async testLocationInGeofence(
    geofenceId: string,
    latitude: number,
    longitude: number
  ): Promise<ApiResponse<{ isInside: boolean; distance: number }>> {
    try {
      const response = await apiClient.post<{ isInside: boolean; distance: number }>(
        `/geofences/${geofenceId}/test`, 
        { latitude, longitude }
      );
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }
}

export default GeofenceService; 