import { Component, computed, signal } from '@angular/core';

/**
 * IfComponent - Demonstrates the modern @if control flow syntax in Angular 17+
 *
 * This component showcases best practices for using @if/@else blocks including:
 * - Simple conditional rendering
 * - Complex boolean expressions
 * - Nested conditions
 * - Integration with Signals for reactive state management
 * - Real-world use cases (authentication, loading states, feature flags)
 *
 * @see https://angular.dev/guide/templates/control-flow
 */
@Component({
  selector: 'app-if',
  imports: [],
  templateUrl: './if.html',
  styleUrl: './if.scss',
})
export class If {
  // ============================================================================
  // Simple Boolean Conditions
  // ============================================================================

  /**
   * Basic visibility toggle - demonstrates simple @if usage
   * Using signal() for reactive state management
   */
  protected isVisible = signal(true);

  /**
   * Toggles the visibility state
   * Best practice: Use descriptive method names that clearly indicate the action
   */
  protected toggleVisibility(): void {
    this.isVisible.update((value) => !value);
  }

  // ============================================================================
  // User Authentication State
  // ============================================================================

  /**
   * Simulates user authentication state
   * Real-world use case: Showing/hiding content based on authentication
   */
  protected isAuthenticated = signal(false);

  /**
   * User information - only available when authenticated
   * Best practice: Use interfaces for type safety (in real apps, define in separate file)
   */
  protected currentUser = signal<{ name: string; role: string } | null>(null);

  /**
   * Simulates user login
   * In production: This would call an authentication service
   */
  protected login(): void {
    this.isAuthenticated.set(true);
    this.currentUser.set({
      name: 'John Doe',
      role: 'Admin',
    });
  }

  /**
   * Simulates user logout
   * Best practice: Always clean up related state when logging out
   */
  protected logout(): void {
    this.isAuthenticated.set(false);
    this.currentUser.set(null);
  }

  // ============================================================================
  // Loading States
  // ============================================================================

  /**
   * Loading state indicator
   * Common pattern: Show loading spinner while fetching data
   */
  protected isLoading = signal(false);

  /**
   * Error state for failed operations
   * Best practice: Always handle error states in your UI
   */
  protected hasError = signal(false);

  /**
   * Data loaded successfully
   * Represents successful data fetch completion
   */
  protected dataLoaded = signal(false);

  /**
   * Simulates an asynchronous data fetch operation
   * Demonstrates proper state management during async operations
   */
  protected fetchData(): void {
    // Reset states
    this.isLoading.set(true);
    this.hasError.set(false);
    this.dataLoaded.set(false);

    // Simulate API call with setTimeout
    setTimeout(() => {
      // Randomly succeed or fail (70% success rate)
      const success = Math.random() > 0.3;

      this.isLoading.set(false);

      if (success) {
        this.dataLoaded.set(true);
      } else {
        this.hasError.set(true);
      }
    }, 2000);
  }

  // ============================================================================
  // Feature Flags & Permissions
  // ============================================================================

  /**
   * Feature flag for beta features
   * Real-world use case: Gradually rolling out new features
   */
  protected betaFeaturesEnabled = signal(false);

  /**
   * User permission level
   * Demonstrates conditional rendering based on user roles
   */
  protected hasAdminPermissions = computed(() => {
    return this.currentUser()?.role === 'Admin';
  });

  /**
   * Toggles beta features
   * Best practice: Use feature flags for A/B testing and gradual rollouts
   */
  protected toggleBetaFeatures(): void {
    this.betaFeaturesEnabled.update((value) => !value);
  }

  // ============================================================================
  // Complex Conditions
  // ============================================================================

  /**
   * Computed signal that combines multiple conditions
   * Best practice: Use computed() for derived state to maintain reactivity
   * This demonstrates how to handle complex business logic
   */
  protected canAccessPremiumContent = computed(() => {
    return this.isAuthenticated() && this.currentUser()?.role === 'Admin' && !this.isLoading();
  });

  /**
   * Item count for demonstrating conditional messages
   * Shows different messages based on numeric values
   */
  protected itemCount = signal(0);

  /**
   * Increments the item count
   */
  protected addItem(): void {
    this.itemCount.update((count) => count + 1);
  }

  /**
   * Decrements the item count (minimum 0)
   * Best practice: Validate state changes to prevent invalid states
   */
  protected removeItem(): void {
    this.itemCount.update((count) => Math.max(0, count - 1));
  }
}
