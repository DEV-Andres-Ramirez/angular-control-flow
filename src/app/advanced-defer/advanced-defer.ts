import { Component, signal, computed } from '@angular/core';

/**
 * Interface for image data in lazy-loaded gallery
 */
interface ImageData {
  id: number;
  url: string;
  thumbnail: string;
  title: string;
  loaded: boolean;
}

/**
 * Interface for chart data
 */
interface ChartData {
  labels: string[];
  values: number[];
}

/**
 * Interface for component loading state tracking
 */
interface ComponentState {
  isLoading: boolean;
  hasError: boolean;
  loadedAt: Date | null;
  errorMessage: string | null;
}

/**
 * AdvancedDeferComponent - Demonstrates advanced @defer control flow syntax in Angular 17+
 *
 * This component showcases comprehensive usage of deferrable views including:
 * - All defer trigger types (when, idle, viewport, interaction, hover, timer, immediate)
 * - Loading states with @loading block and timing options
 * - Placeholder content with @placeholder block and minimum display time
 * - Error handling with @error block and retry functionality
 * - Prefetching strategies for optimal performance
 * - Real-world use cases (image galleries, charts, analytics, heavy components)
 * - Performance optimization patterns
 *
 * Deferrable views allow lazy loading of components to improve initial page load performance
 * by splitting the application into smaller chunks that load on demand.
 *
 * @see https://angular.dev/guide/defer
 */
@Component({
  selector: 'app-advanced-defer',
  imports: [],
  templateUrl: './advanced-defer.html',
  styleUrl: './advanced-defer.scss',
})
export class AdvancedDefer {
  // ============================================================================
  // Conditional Defer (when trigger)
  // ============================================================================

  /**
   * Condition for 'when' trigger
   * Best Practice: Use signals for reactive conditions
   */
  protected dataReady = signal(false);

  /**
   * Toggles the data ready state
   * Demonstrates conditional defer loading
   */
  protected toggleDataReady(): void {
    this.dataReady.update((current) => !current);
  }

  // ============================================================================
  // Loading State Tracking
  // ============================================================================

  /**
   * Tracks which components are currently loading
   * Useful for analytics and debugging
   */
  protected componentStates = signal<Map<string, ComponentState>>(new Map());

  /**
   * Simulates a component load with configurable delay and error probability
   * Real-world use case: Simulating API calls or heavy component initialization
   */
  protected simulateComponentLoad(
    componentName: string,
    delayMs: number = 2000,
    errorProbability: number = 0
  ): Promise<void> {
    return new Promise((resolve, reject) => {
      // Set loading state
      this.updateComponentState(componentName, {
        isLoading: true,
        hasError: false,
        loadedAt: null,
        errorMessage: null,
      });

      setTimeout(() => {
        // Simulate random errors based on probability
        if (Math.random() < errorProbability) {
          this.updateComponentState(componentName, {
            isLoading: false,
            hasError: true,
            loadedAt: null,
            errorMessage: 'Failed to load component. Please try again.',
          });
          reject(new Error('Component load failed'));
        } else {
          this.updateComponentState(componentName, {
            isLoading: false,
            hasError: false,
            loadedAt: new Date(),
            errorMessage: null,
          });
          resolve();
        }
      }, delayMs);
    });
  }

  /**
   * Updates the state of a specific component
   */
  private updateComponentState(componentName: string, state: ComponentState): void {
    this.componentStates.update((states) => {
      const newStates = new Map(states);
      newStates.set(componentName, state);
      return newStates;
    });
  }

  /**
   * Gets the state of a specific component
   */
  protected getComponentState(componentName: string): ComponentState | undefined {
    return this.componentStates().get(componentName);
  }

  /**
   * Retries loading a failed component
   */
  protected retryComponentLoad(componentName: string): void {
    this.simulateComponentLoad(componentName, 1500, 0.2);
  }

  // ============================================================================
  // Image Gallery Example
  // ============================================================================

  /**
   * Image gallery data for lazy loading demonstration
   * Real-world use case: Photo galleries, product images, media libraries
   */
  protected images = signal<ImageData[]>([
    {
      id: 1,
      url: 'https://picsum.photos/800/600?random=1',
      thumbnail: 'https://picsum.photos/200/150?random=1',
      title: 'Mountain Landscape',
      loaded: false,
    },
    {
      id: 2,
      url: 'https://picsum.photos/800/600?random=2',
      thumbnail: 'https://picsum.photos/200/150?random=2',
      title: 'Ocean View',
      loaded: false,
    },
    {
      id: 3,
      url: 'https://picsum.photos/800/600?random=3',
      thumbnail: 'https://picsum.photos/200/150?random=3',
      title: 'City Skyline',
      loaded: false,
    },
    {
      id: 4,
      url: 'https://picsum.photos/800/600?random=4',
      thumbnail: 'https://picsum.photos/200/150?random=4',
      title: 'Forest Path',
      loaded: false,
    },
    {
      id: 5,
      url: 'https://picsum.photos/800/600?random=5',
      thumbnail: 'https://picsum.photos/200/150?random=5',
      title: 'Desert Dunes',
      loaded: false,
    },
    {
      id: 6,
      url: 'https://picsum.photos/800/600?random=6',
      thumbnail: 'https://picsum.photos/200/150?random=6',
      title: 'Snowy Mountains',
      loaded: false,
    },
  ]);

  /**
   * Marks an image as loaded
   */
  protected markImageLoaded(imageId: number): void {
    this.images.update((current) =>
      current.map((img) => (img.id === imageId ? { ...img, loaded: true } : img))
    );
  }

  // ============================================================================
  // Chart Data Example
  // ============================================================================

  /**
   * Chart data for heavy component demonstration
   * Real-world use case: Analytics dashboards, data visualization
   */
  protected chartData = signal<ChartData>({
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    values: [65, 59, 80, 81, 56, 55],
  });

  /**
   * Simulates fetching chart data
   * Best Practice: Defer heavy data processing until needed
   */
  protected loadChartData(): void {
    this.simulateComponentLoad('chart', 1500);
  }

  // ============================================================================
  // Analytics Tracking Example
  // ============================================================================

  /**
   * Tracks when analytics component loads
   * Real-world use case: Third-party analytics scripts (Google Analytics, etc.)
   * Best Practice: Defer analytics to not block critical content
   */
  protected analyticsLoaded = signal(false);

  /**
   * Simulates loading analytics script
   */
  protected loadAnalytics(): void {
    setTimeout(() => {
      this.analyticsLoaded.set(true);
      console.log('Analytics loaded and tracking initialized');
    }, 1000);
  }

  // ============================================================================
  // Heavy Component Simulation
  // ============================================================================

  /**
   * Simulates a heavy component that should be deferred
   * Real-world use case: Rich text editors, video players, complex widgets
   */
  protected heavyComponentData = signal<string[]>([]);

  /**
   * Loads heavy component data
   */
  protected loadHeavyComponent(): void {
    this.simulateComponentLoad('heavy-component', 2000).then(() => {
      this.heavyComponentData.set([
        'Feature 1: Advanced text editing',
        'Feature 2: Real-time collaboration',
        'Feature 3: Version history',
        'Feature 4: Custom plugins',
        'Feature 5: Export to multiple formats',
      ]);
    });
  }

  // ============================================================================
  // Error Handling Examples
  // ============================================================================

  /**
   * Component that will fail to load (for error demonstration)
   */
  protected errorProneComponentState = signal<ComponentState>({
    isLoading: false,
    hasError: false,
    loadedAt: null,
    errorMessage: null,
  });

  /**
   * Attempts to load a component that may fail
   * Demonstrates error handling with @error block
   */
  protected loadErrorProneComponent(): void {
    this.errorProneComponentState.set({
      isLoading: true,
      hasError: false,
      loadedAt: null,
      errorMessage: null,
    });

    // 50% chance of failure for demonstration
    this.simulateComponentLoad('error-prone', 1500, 0.5)
      .then(() => {
        this.errorProneComponentState.set({
          isLoading: false,
          hasError: false,
          loadedAt: new Date(),
          errorMessage: null,
        });
      })
      .catch(() => {
        this.errorProneComponentState.set({
          isLoading: false,
          hasError: true,
          loadedAt: null,
          errorMessage: 'Failed to load component. Please try again.',
        });
      });
  }

  /**
   * Retries loading the error-prone component
   */
  protected retryErrorProneComponent(): void {
    this.loadErrorProneComponent();
  }

  // ============================================================================
  // Prefetch Example
  // ============================================================================

  /**
   * Tracks if prefetched content is ready
   * Best Practice: Prefetch on idle to prepare content before user needs it
   */
  protected prefetchedContentReady = signal(false);

  /**
   * Simulates prefetching content
   */
  protected prefetchContent(): void {
    setTimeout(() => {
      this.prefetchedContentReady.set(true);
      console.log('Content prefetched and ready for instant display');
    }, 1000);
  }

  // ============================================================================
  // Timer-based Defer
  // ============================================================================

  /**
   * Tracks timer-based defer completion
   * Real-world use case: Delayed tooltips, timed notifications
   */
  protected timerCompleted = signal(false);

  /**
   * Called when timer defer completes
   */
  protected onTimerComplete(): void {
    this.timerCompleted.set(true);
  }

  // ============================================================================
  // Viewport Tracking
  // ============================================================================

  /**
   * Tracks which elements have entered viewport
   * Useful for analytics and lazy loading metrics
   */
  protected viewportElements = signal<Set<string>>(new Set());

  /**
   * Marks an element as having entered the viewport
   */
  protected markElementInViewport(elementId: string): void {
    this.viewportElements.update((current) => {
      const newSet = new Set(current);
      newSet.add(elementId);
      return newSet;
    });
    console.log(`Element "${elementId}" entered viewport`);
  }

  // ============================================================================
  // Interaction Tracking
  // ============================================================================

  /**
   * Tracks user interactions with deferred content
   */
  protected interactionCount = signal(0);

  /**
   * Increments interaction counter
   */
  protected trackInteraction(interactionType: string): void {
    this.interactionCount.update((count) => count + 1);
    console.log(`Interaction tracked: ${interactionType}`);
  }

  // ============================================================================
  // Computed Properties
  // ============================================================================

  /**
   * Computes total loaded images
   */
  protected loadedImagesCount = computed(() => {
    return this.images().filter((img) => img.loaded).length;
  });

  /**
   * Computes loading progress percentage
   */
  protected loadingProgress = computed(() => {
    const total = this.images().length;
    const loaded = this.loadedImagesCount();
    return total > 0 ? Math.round((loaded / total) * 100) : 0;
  });

  // ============================================================================
  // Utility Methods
  // ============================================================================

  /**
   * Gets the current time as a formatted string
   * Used in templates to display current time without using 'new Date()' directly
   * @returns Formatted time string (e.g., "3:45:30 PM")
   */
  protected getCurrentTimeString(): string {
    return new Date().toLocaleTimeString();
  }
}
