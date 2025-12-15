import { Component, computed, signal } from '@angular/core';
import { TitleCasePipe } from '@angular/common';

/**
 * Type definitions for better type safety
 * Best Practice: Use union types for switch values to ensure type safety
 */
type Theme = 'light' | 'dark' | 'auto';
type UserRole = 'admin' | 'editor' | 'viewer' | 'guest';
type NotificationType = 'success' | 'error' | 'warning' | 'info';
type PaymentMethod = 'credit-card' | 'paypal' | 'bank-transfer' | 'crypto';
type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
type SubscriptionTier = 'free' | 'basic' | 'pro' | 'enterprise';
type DayOfWeek = 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';

/**
 * Interface for notification messages
 */
interface Notification {
  id: number;
  type: NotificationType;
  message: string;
  timestamp: Date;
}

/**
 * Interface for subscription features
 */
interface SubscriptionFeatures {
  maxUsers: number;
  storage: string;
  support: string;
  features: string[];
}

/**
 * SwitchComponent - Demonstrates the modern @switch control flow syntax in Angular 17+
 *
 * This component showcases best practices for using @switch/@case/@default blocks including:
 * - Type-safe switch expressions with union types
 * - Handling string values (most common use case)
 * - Handling numeric values
 * - Using @default for fallback cases
 * - Real-world use cases (themes, roles, notifications, payment methods)
 * - Integration with Signals for reactive state management
 * - Computed values based on switch conditions
 *
 * @see https://angular.dev/guide/templates/control-flow#switch-block
 */
@Component({
  selector: 'app-switch',
  imports: [TitleCasePipe],
  templateUrl: './switch.html',
  styleUrl: './switch.scss',
})
export class Switch {
  // ============================================================================
  // Theme Selection
  // ============================================================================

  /**
   * Current theme selection
   * Real-world use case: Application theme switcher
   * Best Practice: Use union types for type safety
   */
  protected currentTheme = signal<Theme>('light');

  /**
   * Available themes
   */
  protected readonly themes: Theme[] = ['light', 'dark', 'auto'];

  /**
   * Sets the current theme
   */
  protected setTheme(theme: Theme): void {
    this.currentTheme.set(theme);
  }

  /**
   * Computed theme description
   * Demonstrates using switch logic in TypeScript
   */
  protected themeDescription = computed(() => {
    switch (this.currentTheme()) {
      case 'light':
        return 'Bright and clean interface';
      case 'dark':
        return 'Easy on the eyes in low light';
      case 'auto':
        return 'Adapts to system preferences';
      default:
        return 'Unknown theme';
    }
  });

  // ============================================================================
  // User Role Management
  // ============================================================================

  /**
   * Current user role
   * Real-world use case: Role-based access control (RBAC)
   */
  protected userRole = signal<UserRole>('viewer');

  /**
   * Available roles
   */
  protected readonly roles: UserRole[] = ['admin', 'editor', 'viewer', 'guest'];

  /**
   * Sets the user role
   */
  protected setRole(role: UserRole): void {
    this.userRole.set(role);
  }

  /**
   * Computed permissions based on role
   * Best Practice: Derive permissions from roles using computed signals
   */
  protected permissions = computed(() => {
    const role = this.userRole();
    switch (role) {
      case 'admin':
        return {
          canCreate: true,
          canEdit: true,
          canDelete: true,
          canView: true,
          canManageUsers: true,
        };
      case 'editor':
        return {
          canCreate: true,
          canEdit: true,
          canDelete: false,
          canView: true,
          canManageUsers: false,
        };
      case 'viewer':
        return {
          canCreate: false,
          canEdit: false,
          canDelete: false,
          canView: true,
          canManageUsers: false,
        };
      case 'guest':
        return {
          canCreate: false,
          canEdit: false,
          canDelete: false,
          canView: false,
          canManageUsers: false,
        };
      default:
        return {
          canCreate: false,
          canEdit: false,
          canDelete: false,
          canView: false,
          canManageUsers: false,
        };
    }
  });

  // ============================================================================
  // Notification System
  // ============================================================================

  /**
   * Current notification type
   * Real-world use case: Toast/alert notification system
   */
  protected notificationType = signal<NotificationType>('info');

  /**
   * Available notification types
   */
  protected readonly notificationTypes: NotificationType[] = [
    'success',
    'error',
    'warning',
    'info',
  ];

  /**
   * Sample notifications
   */
  protected notifications = signal<Notification[]>([
    { id: 1, type: 'success', message: 'Profile updated successfully', timestamp: new Date() },
    { id: 2, type: 'error', message: 'Failed to save changes', timestamp: new Date() },
    { id: 3, type: 'warning', message: 'Your session will expire soon', timestamp: new Date() },
    { id: 4, type: 'info', message: 'New features available', timestamp: new Date() },
  ]);

  /**
   * Sets the notification type
   */
  protected setNotificationType(type: NotificationType): void {
    this.notificationType.set(type);
  }

  // ============================================================================
  // Payment Method Selection
  // ============================================================================

  /**
   * Selected payment method
   * Real-world use case: E-commerce checkout flow
   */
  protected paymentMethod = signal<PaymentMethod>('credit-card');

  /**
   * Available payment methods
   */
  protected readonly paymentMethods: PaymentMethod[] = [
    'credit-card',
    'paypal',
    'bank-transfer',
    'crypto',
  ];

  /**
   * Sets the payment method
   */
  protected setPaymentMethod(method: PaymentMethod): void {
    this.paymentMethod.set(method);
  }

  /**
   * Computed processing time based on payment method
   */
  protected processingTime = computed(() => {
    switch (this.paymentMethod()) {
      case 'credit-card':
        return 'Instant';
      case 'paypal':
        return 'Instant';
      case 'bank-transfer':
        return '1-3 business days';
      case 'crypto':
        return '10-30 minutes';
      default:
        return 'Unknown';
    }
  });

  // ============================================================================
  // Order Status Workflow
  // ============================================================================

  /**
   * Current order status
   * Real-world use case: Order tracking system
   */
  protected orderStatus = signal<OrderStatus>('pending');

  /**
   * Available order statuses
   */
  protected readonly orderStatuses: OrderStatus[] = [
    'pending',
    'processing',
    'shipped',
    'delivered',
    'cancelled',
  ];

  /**
   * Sets the order status
   */
  protected setOrderStatus(status: OrderStatus): void {
    this.orderStatus.set(status);
  }

  /**
   * Computed next possible actions based on current status
   * Best Practice: Use computed signals for workflow logic
   */
  protected nextActions = computed(() => {
    switch (this.orderStatus()) {
      case 'pending':
        return ['Process Order', 'Cancel Order'];
      case 'processing':
        return ['Mark as Shipped', 'Cancel Order'];
      case 'shipped':
        return ['Mark as Delivered'];
      case 'delivered':
        return ['Request Return'];
      case 'cancelled':
        return ['Reorder'];
      default:
        return [];
    }
  });

  // ============================================================================
  // Subscription Tier System
  // ============================================================================

  /**
   * Current subscription tier
   * Real-world use case: SaaS pricing tiers
   */
  protected subscriptionTier = signal<SubscriptionTier>('free');

  /**
   * Available subscription tiers
   */
  protected readonly subscriptionTiers: SubscriptionTier[] = ['free', 'basic', 'pro', 'enterprise'];

  /**
   * Sets the subscription tier
   */
  protected setSubscriptionTier(tier: SubscriptionTier): void {
    this.subscriptionTier.set(tier);
  }

  /**
   * Computed subscription features based on tier
   * Best Practice: Use computed signals for complex derived data
   */
  protected subscriptionFeatures = computed((): SubscriptionFeatures => {
    switch (this.subscriptionTier()) {
      case 'free':
        return {
          maxUsers: 1,
          storage: '1 GB',
          support: 'Community',
          features: ['Basic features', 'Limited API calls'],
        };
      case 'basic':
        return {
          maxUsers: 5,
          storage: '10 GB',
          support: 'Email support',
          features: ['All basic features', 'Standard API calls', 'Analytics'],
        };
      case 'pro':
        return {
          maxUsers: 25,
          storage: '100 GB',
          support: 'Priority support',
          features: [
            'All basic features',
            'Unlimited API calls',
            'Advanced analytics',
            'Custom integrations',
          ],
        };
      case 'enterprise':
        return {
          maxUsers: -1, // Unlimited
          storage: 'Unlimited',
          support: '24/7 dedicated support',
          features: [
            'All features',
            'Unlimited everything',
            'Custom development',
            'SLA guarantee',
            'Dedicated account manager',
          ],
        };
      default:
        return {
          maxUsers: 0,
          storage: '0 GB',
          support: 'None',
          features: [],
        };
    }
  });

  // ============================================================================
  // Day of Week Example
  // ============================================================================

  /**
   * Current day of week
   * Real-world use case: Schedule-based features
   */
  protected currentDay = signal<DayOfWeek>('monday');

  /**
   * Available days
   */
  protected readonly daysOfWeek: DayOfWeek[] = [
    'monday',
    'tuesday',
    'wednesday',
    'thursday',
    'friday',
    'saturday',
    'sunday',
  ];

  /**
   * Sets the current day
   */
  protected setDay(day: DayOfWeek): void {
    this.currentDay.set(day);
  }

  /**
   * Computed day type (weekday vs weekend)
   */
  protected dayType = computed(() => {
    const day = this.currentDay();
    switch (day) {
      case 'saturday':
      case 'sunday':
        return 'weekend';
      case 'monday':
      case 'tuesday':
      case 'wednesday':
      case 'thursday':
      case 'friday':
        return 'weekday';
      default:
        return 'unknown';
    }
  });

  // ============================================================================
  // Numeric Switch Example
  // ============================================================================

  /**
   * Rating value (1-5)
   * Demonstrates switch with numeric values
   */
  protected rating = signal<number>(3);

  /**
   * Sets the rating
   */
  protected setRating(value: number): void {
    this.rating.set(value);
  }

  /**
   * Computed rating description
   */
  protected ratingDescription = computed(() => {
    switch (this.rating()) {
      case 1:
        return 'Poor';
      case 2:
        return 'Fair';
      case 3:
        return 'Good';
      case 4:
        return 'Very Good';
      case 5:
        return 'Excellent';
      default:
        return 'Not rated';
    }
  });
}
