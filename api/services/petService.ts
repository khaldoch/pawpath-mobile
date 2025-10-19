import apiClient from '../apiClient';
import { PET_ENDPOINTS } from '../endpoints';
import { ApiResponse } from '../apiClient';

// Types for pet management requests and responses
export interface CreatePetRequest {
  name: string;
  type: string;
  breed: string;
  gender: string;
  dateOfBirth: string;
  weight: number;
  photoUrl: string;
  device: {
    deviceUniqueId: string;
    currentLocation: {
      latitude: number;
      longitude: number;
    };
  };
}

export interface Pet {
  id: number;
  name: string;
  type: 'DOG' | 'CAT' | 'BIRD' | 'FISH' | 'RABBIT' | 'HAMSTER' | 'OTHER';
  breed: string;
  deviceId: string;
  birthDate: string;
  weight: number;
  color: string;
  microchipId?: string;
  photoUrl?: string;
  lastLocation?: {
    latitude: number;
    longitude: number;
    timestamp: string;
    accuracy?: number;
  };
  device?: {
    id: string;
    name: string;
    batteryLevel: number;
    lastSeen: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface PetListItem {
  id: number;
  name: string;
  type: 'DOG' | 'CAT' | 'BIRD' | 'FISH' | 'RABBIT' | 'HAMSTER' | 'OTHER';
  breed: string;
  deviceId: string;
  birthDate: string;
  weight: number;
  color: string;
  lastLocation?: {
    latitude: number;
    longitude: number;
    timestamp: string;
  };
}

export interface UpdatePetRequest {
  name?: string;
  weight?: number;
  breed?: string;
  color?: string;
  microchipId?: string;
}

export interface UpdatePetResponse {
  message: string;
  pet: {
    id: number;
    name: string;
    weight: number;
    breed: string;
    color: string;
    microchipId?: string;
    updatedAt: string;
  };
}

export interface CreatePetResponse {
  id: number;
  name: string;
  type: string;
  breed: string;
  gender: string;
  dateOfBirth: string;
  weight: number;
  photoUrl: string;
  device: {
    deviceUniqueId: string;
    currentLocation: {
      latitude: number;
      longitude: number;
    };
  };
  createdAt: string;
}

/**
 * Pet Management Service
 * Handles all pet-related operations including CRUD operations and breed information
 */
export class PetService {
  /**
   * Get all pets belonging to the authenticated user
   */
  static async getAllPets(): Promise<ApiResponse<PetListItem[]>> {
    try {
      const response = await apiClient.get<PetListItem[]>(PET_ENDPOINTS.ALL);
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Get detailed information for a specific pet
   */
  static async getPet(petId: string): Promise<ApiResponse<Pet>> {
    try {
      const response = await apiClient.get<Pet>(PET_ENDPOINTS.PET(petId));
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Create a new pet profile and associate with tracking device
   */
  static async createPet(petData: CreatePetRequest): Promise<ApiResponse<CreatePetResponse>> {
    try {
      const response = await apiClient.post<CreatePetResponse>(PET_ENDPOINTS.CREATE, petData);
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Update pet information and details
   */
  static async updatePet(petId: string, petData: UpdatePetRequest): Promise<ApiResponse<UpdatePetResponse>> {
    try {
      const response = await apiClient.put<UpdatePetResponse>(PET_ENDPOINTS.UPDATE(petId), petData);
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Get available breeds for specified pet type
   */
  static async getBreeds(petType: string): Promise<ApiResponse<string[]>> {
    try {
      const response = await apiClient.get<string[]>(PET_ENDPOINTS.BREEDS(petType));
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Delete a pet (if this endpoint exists in the API)
   * Note: This endpoint is not explicitly mentioned in the guide but is commonly available
   */
  static async deletePet(petId: string): Promise<ApiResponse<{ message: string }>> {
    try {
      const response = await apiClient.delete<{ message: string }>(PET_ENDPOINTS.PET(petId));
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }
}

export default PetService; 