import apiClient from '../apiClient';
import { WELLNESS_ENDPOINTS } from '../endpoints';
import { ApiResponse } from '../apiClient';

// Types for wellness tracking requests and responses
export interface WellnessOverview {
  petId: number;
  petName: string;
  date: string;
  overview: {
    activityLevel: 'LOW' | 'MEDIUM' | 'HIGH';
    steps: number;
    distance: number;
    caloriesBurned: number;
    activeTime: number;
    restTime: number;
  };
  healthMetrics: {
    heartRate: {
      average: number;
      min: number;
      max: number;
      unit: 'bpm';
    };
    temperature: {
      value: number;
      unit: 'celsius';
      status: 'NORMAL' | 'ELEVATED' | 'HIGH';
    };
    weight: {
      value: number;
      unit: 'kg';
      trend: 'INCREASING' | 'DECREASING' | 'STABLE';
    };
  };
  behavioralPatterns: {
    sleepQuality: 'POOR' | 'FAIR' | 'GOOD' | 'EXCELLENT';
    stressLevel: 'LOW' | 'MEDIUM' | 'HIGH';
    socialActivity: 'LOW' | 'MEDIUM' | 'HIGH';
  };
  alerts: {
    type: string;
    message: string;
    severity: 'INFO' | 'WARNING' | 'ALERT';
  }[];
}

export interface WellnessHistoryQuery {
  startDate: string; // YYYY-MM-DD format
  endDate: string;   // YYYY-MM-DD format
}

export interface DailyWellnessData {
  date: string;
  steps: number;
  distance: number;
  caloriesBurned: number;
  activeTime: number;
  heartRate: {
    average: number;
    min: number;
    max: number;
  };
  temperature: number;
}

export interface WellnessHistory {
  petId: number;
  petName: string;
  period: {
    startDate: string;
    endDate: string;
  };
  dailyData: DailyWellnessData[];
  trends: {
    activityTrend: 'INCREASING' | 'DECREASING' | 'STABLE';
    weightTrend: 'INCREASING' | 'DECREASING' | 'STABLE';
    healthTrend: 'IMPROVING' | 'DECLINING' | 'STABLE';
  };
  insights: {
    type: string;
    message: string;
    severity: 'INFO' | 'WARNING' | 'ALERT';
  }[];
}

export interface HealthMetrics {
  heartRate: {
    current: number;
    average: number;
    min: number;
    max: number;
    unit: 'bpm';
  };
  temperature: {
    current: number;
    average: number;
    unit: 'celsius';
    status: 'NORMAL' | 'ELEVATED' | 'HIGH';
  };
  weight: {
    current: number;
    previous: number;
    change: number;
    unit: 'kg';
    trend: 'INCREASING' | 'DECREASING' | 'STABLE';
  };
  activity: {
    steps: number;
    distance: number;
    caloriesBurned: number;
    activeTime: number;
    restTime: number;
  };
}

export interface WellnessAlert {
  id: number;
  type: 'LOW_ACTIVITY' | 'HIGH_HEART_RATE' | 'TEMPERATURE_ALERT' | 'WEIGHT_CHANGE' | 'SLEEP_ISSUE';
  message: string;
  severity: 'INFO' | 'WARNING' | 'ALERT';
  timestamp: string;
  resolved: boolean;
  petId: number;
}

/**
 * Wellness Tracking Service
 * Handles pet health metrics, activity levels, and behavioral patterns
 */
export class WellnessService {
  /**
   * Get comprehensive wellness overview for a pet
   */
  static async getWellnessOverview(
    petId: string, 
    date?: string
  ): Promise<ApiResponse<WellnessOverview>> {
    try {
      const params = date ? `?date=${date}` : '';
      const response = await apiClient.get<WellnessOverview>(
        `${WELLNESS_ENDPOINTS.OVERVIEW(petId)}${params}`
      );
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Retrieve historical wellness data and trends
   */
  static async getWellnessHistory(
    petId: string, 
    query: WellnessHistoryQuery
  ): Promise<ApiResponse<WellnessHistory>> {
    try {
      const params = new URLSearchParams({
        startDate: query.startDate,
        endDate: query.endDate,
      });
      
      const response = await apiClient.get<WellnessHistory>(
        `${WELLNESS_ENDPOINTS.HISTORY(petId)}?${params.toString()}`
      );
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Get current health metrics for a pet
   */
  static async getHealthMetrics(petId: string): Promise<ApiResponse<HealthMetrics>> {
    try {
      const response = await apiClient.get<HealthMetrics>(`/wellness/${petId}/metrics`);
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Get wellness alerts for a pet
   */
  static async getWellnessAlerts(
    petId: string, 
    resolved?: boolean
  ): Promise<ApiResponse<WellnessAlert[]>> {
    try {
      const params = resolved !== undefined ? `?resolved=${resolved}` : '';
      const response = await apiClient.get<WellnessAlert[]>(
        `/wellness/${petId}/alerts${params}`
      );
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Mark wellness alert as resolved
   */
  static async resolveAlert(
    petId: string, 
    alertId: number
  ): Promise<ApiResponse<{ message: string }>> {
    try {
      const response = await apiClient.put<{ message: string }>(
        `/wellness/${petId}/alerts/${alertId}/resolve`
      );
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Get activity summary for a specific period
   */
  static async getActivitySummary(
    petId: string,
    startDate: string,
    endDate: string
  ): Promise<ApiResponse<{
    totalSteps: number;
    totalDistance: number;
    totalCaloriesBurned: number;
    averageActiveTime: number;
    averageRestTime: number;
    activityTrend: 'INCREASING' | 'DECREASING' | 'STABLE';
  }>> {
    try {
      const params = new URLSearchParams({
        startDate,
        endDate,
      });
      
      const response = await apiClient.get<{
        totalSteps: number;
        totalDistance: number;
        totalCaloriesBurned: number;
        averageActiveTime: number;
        averageRestTime: number;
        activityTrend: 'INCREASING' | 'DECREASING' | 'STABLE';
      }>(`/wellness/${petId}/activity-summary?${params.toString()}`);
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Get sleep analysis for a pet
   */
  static async getSleepAnalysis(
    petId: string,
    date?: string
  ): Promise<ApiResponse<{
    totalSleepTime: number;
    deepSleepTime: number;
    lightSleepTime: number;
    sleepQuality: 'POOR' | 'FAIR' | 'GOOD' | 'EXCELLENT';
    sleepEfficiency: number;
    sleepInterruptions: number;
    recommendations: string[];
  }>> {
    try {
      const params = date ? `?date=${date}` : '';
      const response = await apiClient.get<{
        totalSleepTime: number;
        deepSleepTime: number;
        lightSleepTime: number;
        sleepQuality: 'POOR' | 'FAIR' | 'GOOD' | 'EXCELLENT';
        sleepEfficiency: number;
        sleepInterruptions: number;
        recommendations: string[];
      }>(`/wellness/${petId}/sleep-analysis${params}`);
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Get weight tracking data
   */
  static async getWeightHistory(
    petId: string,
    startDate: string,
    endDate: string
  ): Promise<ApiResponse<{
    measurements: {
      date: string;
      weight: number;
      unit: 'kg';
    }[];
    trend: 'INCREASING' | 'DECREASING' | 'STABLE';
    averageWeight: number;
    weightChange: number;
  }>> {
    try {
      const params = new URLSearchParams({
        startDate,
        endDate,
      });
      
      const response = await apiClient.get<{
        measurements: {
          date: string;
          weight: number;
          unit: 'kg';
        }[];
        trend: 'INCREASING' | 'DECREASING' | 'STABLE';
        averageWeight: number;
        weightChange: number;
      }>(`/wellness/${petId}/weight-history?${params.toString()}`);
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Add manual weight measurement
   */
  static async addWeightMeasurement(
    petId: string,
    weight: number,
    date?: string
  ): Promise<ApiResponse<{ message: string; measurement: { date: string; weight: number; unit: 'kg'; } }>> {
    try {
      const response = await apiClient.post<{ message: string; measurement: { date: string; weight: number; unit: 'kg'; } }>(
        `/wellness/${petId}/weight`, 
        { weight, date: date || new Date().toISOString().split('T')[0] }
      );
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }
}

export default WellnessService; 