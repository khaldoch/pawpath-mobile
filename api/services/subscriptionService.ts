import apiClient from '../apiClient';
import { SUBSCRIPTION_ENDPOINTS } from '../endpoints';
import { ApiResponse } from '../apiClient';

// Types for subscription management requests and responses
export interface Subscription {
  id: string;
  status: 'active' | 'canceled' | 'past_due' | 'unpaid' | 'trialing';
  plan: {
    id: string;
    name: string;
    price: number;
    currency: string;
    interval: 'month' | 'year';
    features: string[];
  };
  deviceId: string;
  petName: string;
  currentPeriodStart: string;
  currentPeriodEnd: string;
  cancelAtPeriodEnd: boolean;
  createdAt: string;
}

export interface SubscriptionList {
  subscriptions: Subscription[];
  totalActiveSubscriptions: number;
  totalMonthlyCost: number;
}

export interface DeviceSubscription {
  subscription: Subscription;
}

export interface SetupSubscriptionRequest {
  planId: string;
  deviceId: string;
  paymentMethodId: string;
  couponCode?: string;
}

export interface SetupSubscriptionResponse {
  message: string;
  subscription: {
    id: string;
    status: 'active' | 'canceled' | 'past_due' | 'unpaid' | 'trialing';
    plan: {
      id: string;
      name: string;
      price: number;
      currency: string;
    };
    deviceId: string;
    currentPeriodStart: string;
    currentPeriodEnd: string;
    discount?: {
      couponCode: string;
      amountOff: number;
    };
  };
}

export interface StripeWebhookEvent {
  id: string;
  object: 'event';
  type: string;
  data: {
    object: {
      id: string;
      subscription?: string;
      amount_paid?: number;
      currency?: string;
      status?: string;
      [key: string]: any;
    };
  };
}

export interface WebhookResponse {
  message: string;
}

export interface Plan {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  interval: 'month' | 'year';
  features: string[];
  maxDevices: number;
  maxPets: number;
  isPopular?: boolean;
}

export interface BillingHistory {
  invoices: {
    id: string;
    amount: number;
    currency: string;
    status: 'paid' | 'open' | 'void' | 'uncollectible';
    created: string;
    dueDate: string;
    subscriptionId: string;
    deviceId: string;
    petName: string;
  }[];
  total: number;
  hasMore: boolean;
}

export interface PaymentMethod {
  id: string;
  type: 'card' | 'bank_account';
  card?: {
    brand: string;
    last4: string;
    expMonth: number;
    expYear: number;
  };
  bankAccount?: {
    bankName: string;
    last4: string;
    routingNumber: string;
  };
  isDefault: boolean;
}

export interface UpdateSubscriptionRequest {
  planId?: string;
  cancelAtPeriodEnd?: boolean;
  paymentMethodId?: string;
}

export interface UpdateSubscriptionResponse {
  message: string;
  subscription: Subscription;
}

/**
 * Subscription Management Service
 * Handles payment processing, subscription plans, and billing through Stripe integration
 */
export class SubscriptionService {
  /**
   * Get user's current subscription information
   */
  static async getSubscriptions(): Promise<ApiResponse<SubscriptionList>> {
    try {
      const response = await apiClient.get<SubscriptionList>(SUBSCRIPTION_ENDPOINTS.ALL);
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Setup new subscription and payment method
   */
  static async setupSubscription(
    setupData: SetupSubscriptionRequest
  ): Promise<ApiResponse<SetupSubscriptionResponse>> {
    try {
      const response = await apiClient.post<SetupSubscriptionResponse>(
        SUBSCRIPTION_ENDPOINTS.SETUP, 
        setupData
      );
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Get subscription details for specific device
   */
  static async getDeviceSubscription(deviceId: string): Promise<ApiResponse<DeviceSubscription>> {
    try {
      const response = await apiClient.get<DeviceSubscription>(
        SUBSCRIPTION_ENDPOINTS.DEVICE_SUBSCRIPTION(deviceId)
      );
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Handle Stripe webhook events
   */
  static async processWebhook(event: StripeWebhookEvent): Promise<ApiResponse<WebhookResponse>> {
    try {
      const response = await apiClient.post<WebhookResponse>(
        SUBSCRIPTION_ENDPOINTS.WEBHOOK, 
        event
      );
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Get available subscription plans
   */
  static async getPlans(): Promise<ApiResponse<Plan[]>> {
    try {
      const response = await apiClient.get<Plan[]>('/subscriptions/plans');
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Get plan by ID
   */
  static async getPlan(planId: string): Promise<ApiResponse<Plan>> {
    try {
      const response = await apiClient.get<Plan>(`/subscriptions/plans/${planId}`);
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Update subscription
   */
  static async updateSubscription(
    subscriptionId: string, 
    updateData: UpdateSubscriptionRequest
  ): Promise<ApiResponse<UpdateSubscriptionResponse>> {
    try {
      const response = await apiClient.put<UpdateSubscriptionResponse>(
        `/subscriptions/${subscriptionId}`, 
        updateData
      );
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Cancel subscription
   */
  static async cancelSubscription(
    subscriptionId: string, 
    cancelAtPeriodEnd: boolean = true
  ): Promise<ApiResponse<{ message: string; subscription: Subscription }>> {
    try {
      const response = await apiClient.post<{ message: string; subscription: Subscription }>(
        `/subscriptions/${subscriptionId}/cancel`, 
        { cancelAtPeriodEnd }
      );
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Reactivate canceled subscription
   */
  static async reactivateSubscription(
    subscriptionId: string
  ): Promise<ApiResponse<{ message: string; subscription: Subscription }>> {
    try {
      const response = await apiClient.post<{ message: string; subscription: Subscription }>(
        `/subscriptions/${subscriptionId}/reactivate`
      );
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Get billing history
   */
  static async getBillingHistory(
    limit?: number, 
    offset?: number
  ): Promise<ApiResponse<BillingHistory>> {
    try {
      const params = new URLSearchParams();
      if (limit) params.append('limit', limit.toString());
      if (offset) params.append('offset', offset.toString());
      
      const response = await apiClient.get<BillingHistory>(
        `/subscriptions/billing-history?${params.toString()}`
      );
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Get payment methods
   */
  static async getPaymentMethods(): Promise<ApiResponse<PaymentMethod[]>> {
    try {
      const response = await apiClient.get<PaymentMethod[]>('/subscriptions/payment-methods');
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Add payment method
   */
  static async addPaymentMethod(
    paymentMethodId: string
  ): Promise<ApiResponse<{ message: string; paymentMethod: PaymentMethod }>> {
    try {
      const response = await apiClient.post<{ message: string; paymentMethod: PaymentMethod }>(
        '/subscriptions/payment-methods', 
        { paymentMethodId }
      );
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Remove payment method
   */
  static async removePaymentMethod(
    paymentMethodId: string
  ): Promise<ApiResponse<{ message: string }>> {
    try {
      const response = await apiClient.delete<{ message: string }>(
        `/subscriptions/payment-methods/${paymentMethodId}`
      );
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Set default payment method
   */
  static async setDefaultPaymentMethod(
    paymentMethodId: string
  ): Promise<ApiResponse<{ message: string }>> {
    try {
      const response = await apiClient.put<{ message: string }>(
        `/subscriptions/payment-methods/${paymentMethodId}/default`
      );
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Get subscription usage statistics
   */
  static async getUsageStats(): Promise<ApiResponse<{
    totalSubscriptions: number;
    activeSubscriptions: number;
    monthlyRevenue: number;
    averageSubscriptionValue: number;
    topPlans: {
      planId: string;
      planName: string;
      subscriptionCount: number;
    }[];
  }>> {
    try {
      const response = await apiClient.get<{
        totalSubscriptions: number;
        activeSubscriptions: number;
        monthlyRevenue: number;
        averageSubscriptionValue: number;
        topPlans: {
          planId: string;
          planName: string;
          subscriptionCount: number;
        }[];
      }>('/subscriptions/usage-stats');
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }

  /**
   * Validate coupon code
   */
  static async validateCoupon(
    couponCode: string
  ): Promise<ApiResponse<{
    valid: boolean;
    discount: {
      type: 'percentage' | 'fixed';
      value: number;
      currency?: string;
    };
    description: string;
    expiresAt?: string;
  }>> {
    try {
      const response = await apiClient.post<{
        valid: boolean;
        discount: {
          type: 'percentage' | 'fixed';
          value: number;
          currency?: string;
        };
        description: string;
        expiresAt?: string;
      }>('/subscriptions/validate-coupon', { couponCode });
      return { data: response };
    } catch (error) {
      return { data: null, error: error as string };
    }
  }
}

export default SubscriptionService; 