import apiClient from '../apiClient';
import { DEVICE_ENDPOINTS } from '../endpoints';
import { ApiResponse } from '../apiClient';

// Types for device management requests and responses
export interface Device {
  id: string;
  name: string;
  description: string;
  petId: number;
  petName: string;
  batteryLevel: number;
  lastSeen: string;
  lastLocation: {
    latitude: number;
    longitude: number;
    timestamp: string;
    accuracy: number;
    speed: number;
  };
  status: 'ONLINE' | 'OFFLINE' | 'INACTIVE';
  createdAt: string;
}

export interface Position {
  id: number;
  deviceId: string;
  latitude: number;
  longitude: number;
  timestamp: string;
  accuracy: number;
  speed: number;
  altitude: number;
  course: number;
}

export interface CreateDeviceRequest {
  deviceId: string;
  name: string;
  description: string;
  model: string;
  serialNumber: string;
}

export interface CreateDeviceResponse {
  message: string;
  device: {
    id: string;
    name: string;
    description: string;
    model: string;
    serialNumber: string;
    status: 'INACTIVE';
    createdAt: string;
  };
}

export interface DevicePositionsQuery {
  from: string; // ISO format date/time
  to: string;   // ISO format date/time
}

/**
 * Device Management Service
 * Handles GPS tracking devices, their positions, and integration with the Traccar tracking platform
 */
export class DeviceService {
  /**
   * Get all GPS devices associated with user's pets
   */
  static async getAllDevices(): Promise<ApiResponse<Device[]>> {
    try {
      const response = await apiClient.get<Device[]>(DEVICE_ENDPOINTS.ALL);
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Retrieve historical position data for a device
   */
  static async getDevicePositions(
    deviceId: string, 
    query: DevicePositionsQuery
  ): Promise<ApiResponse<Position[]>> {
    try {
      const params = new URLSearchParams({
        from: query.from,
        to: query.to,
      });
      
      const response = await apiClient.get<Position[]>(
        `${DEVICE_ENDPOINTS.POSITIONS(deviceId)}?${params.toString()}`
      );
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Add new GPS device (admin only)
   * Requires admin API key in headers
   */
  static async addDevice(deviceData: CreateDeviceRequest): Promise<ApiResponse<CreateDeviceResponse>> {
    try {
      const response = await apiClient.post<CreateDeviceResponse>(
        DEVICE_ENDPOINTS.ADMIN_ADD_DEVICE, 
        deviceData
      );
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Get device by ID
   */
  static async getDevice(deviceId: string): Promise<ApiResponse<Device>> {
    try {
      const response = await apiClient.get<Device>(`/devices/${deviceId}`);
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Update device information
   */
  static async updateDevice(
    deviceId: string, 
    deviceData: Partial<CreateDeviceRequest>
  ): Promise<ApiResponse<{ message: string; device: Device }>> {
    try {
      const response = await apiClient.put<{ message: string; device: Device }>(
        `/devices/${deviceId}`, 
        deviceData
      );
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Delete device (admin only)
   */
  static async deleteDevice(deviceId: string): Promise<ApiResponse<{ message: string }>> {
    try {
      const response = await apiClient.delete<{ message: string }>(`/devices/${deviceId}`);
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Get real-time location for a device
   */
  static async getCurrentLocation(deviceId: string): Promise<ApiResponse<Position>> {
    try {
      const response = await apiClient.get<Position>(`/devices/${deviceId}/location`);
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Get device status and battery information
   */
  static async getDeviceStatus(deviceId: string): Promise<ApiResponse<{
    status: 'ONLINE' | 'OFFLINE' | 'INACTIVE';
    batteryLevel: number;
    lastSeen: string;
    signalStrength?: number;
  }>> {
    try {
      const response = await apiClient.get<{
        status: 'ONLINE' | 'OFFLINE' | 'INACTIVE';
        batteryLevel: number;
        lastSeen: string;
        signalStrength?: number;
      }>(`/devices/${deviceId}/status`);
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }
}

export default DeviceService; 