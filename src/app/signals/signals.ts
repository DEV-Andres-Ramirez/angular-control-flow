import { Component, signal, computed, effect, Signal, WritableSignal } from '@angular/core';
import { JsonPipe } from '@angular/common';

/**
 * Interface for a product in the shopping cart
 */
interface Product {
  id: number;
  name: string;
  price: number;
  quantity: number;
  category: string;
}

/**
 * Interface for user profile data
 */
interface UserProfile {
  name: string;
  email: string;
  age: number;
  premium: boolean;
}

/**
 * Interface for form validation state
 */
interface FormValidation {
  isValid: boolean;
  errors: string[];
}

/**
 * Interface for API response
 */
interface ApiResponse<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

/**
 * SignalsComponent - Demonstrates Angular Signals for Zoneless Applications
 *
 * This component showcases comprehensive usage of Angular Signals including:
 * - signal() - Creating writable signals
 * - computed() - Deriving values from other signals
 * - effect() - Side effects that run when signals change
 * - WritableSignal vs ReadonlySignal
 * - Zoneless change detection patterns
 * - Real-world use cases (shopping cart, forms, data sync)
 * - Performance optimization with signals
 * - Best practices for signal-based state management
 *
 * Signals are the foundation of Angular's new reactivity system and are essential
 * for zoneless applications that don't rely on Zone.js for change detection.
 *
 * @see https://angular.dev/guide/signals
 */
@Component({
  selector: 'app-signals',
  imports: [JsonPipe],
  templateUrl: './signals.html',
  styleUrl: './signals.scss',
})
export class Signals {
  // ============================================================================
  // Basic Signals (Writable)
  // ============================================================================

  /**
   * Simple counter signal
   * Best Practice: Use signal() for mutable state
   */
  protected counter = signal(0);

  /**
   * Increments the counter
   */
  protected incrementCounter(): void {
    this.counter.update((value) => value + 1);
  }

  /**
   * Decrements the counter
   */
  protected decrementCounter(): void {
    this.counter.update((value) => value - 1);
  }

  /**
   * Resets the counter to zero
   */
  protected resetCounter(): void {
    this.counter.set(0);
  }

  // ============================================================================
  // Computed Signals (Readonly)
  // ============================================================================

  /**
   * Computed signal that doubles the counter value
   * Best Practice: Use computed() for derived values
   * Computed signals are memoized and only recalculate when dependencies change
   */
  protected doubleCounter = computed(() => this.counter() * 2);

  /**
   * Computed signal that determines if counter is even
   */
  protected isCounterEven = computed(() => this.counter() % 2 === 0);

  /**
   * Computed signal for counter status message
   */
  protected counterStatus = computed(() => {
    const value = this.counter();
    if (value === 0) return 'Zero';
    if (value > 0) return 'Positive';
    return 'Negative';
  });

  // ============================================================================
  // User Profile Example
  // ============================================================================

  /**
   * User profile signal
   * Real-world use case: User settings, profile management
   */
  protected userProfile = signal<UserProfile>({
    name: 'John Doe',
    email: 'john@example.com',
    age: 30,
    premium: false,
  });

  /**
   * Computed signal for user display name
   */
  protected userDisplayName = computed(() => {
    const profile = this.userProfile();
    return profile.premium ? `${profile.name} ⭐` : profile.name;
  });

  /**
   * Computed signal for user eligibility
   */
  protected isEligibleForDiscount = computed(() => {
    const profile = this.userProfile();
    return profile.age >= 65 || profile.premium;
  });

  /**
   * Updates user profile
   * Best Practice: Use immutable updates for objects
   */
  protected updateUserName(name: string): void {
    this.userProfile.update((current) => ({
      ...current,
      name,
    }));
  }

  /**
   * Toggles premium status
   */
  protected togglePremium(): void {
    this.userProfile.update((current) => ({
      ...current,
      premium: !current.premium,
    }));
  }

  // ============================================================================
  // Shopping Cart Example
  // ============================================================================

  /**
   * Shopping cart items signal
   * Real-world use case: E-commerce shopping cart
   */
  protected cartItems = signal<Product[]>([
    { id: 1, name: 'Laptop', price: 999, quantity: 1, category: 'Electronics' },
    { id: 2, name: 'Mouse', price: 29, quantity: 2, category: 'Electronics' },
    { id: 3, name: 'Keyboard', price: 79, quantity: 1, category: 'Electronics' },
  ]);

  /**
   * Computed signal for cart total
   * Best Practice: Use computed for calculations based on signals
   */
  protected cartTotal = computed(() => {
    return this.cartItems().reduce((total, item) => total + item.price * item.quantity, 0);
  });

  /**
   * Computed signal for total items count
   */
  protected cartItemsCount = computed(() => {
    return this.cartItems().reduce((count, item) => count + item.quantity, 0);
  });

  /**
   * Computed signal for cart summary
   */
  protected cartSummary = computed(() => {
    const total = this.cartTotal();
    const count = this.cartItemsCount();
    return `${count} item${count !== 1 ? 's' : ''} - $${total.toFixed(2)}`;
  });

  /**
   * Adds a product to the cart
   */
  protected addToCart(product: Product): void {
    this.cartItems.update((items) => [...items, product]);
  }

  /**
   * Removes a product from the cart
   * Best Practice: Use immutable array operations
   */
  protected removeFromCart(productId: number): void {
    this.cartItems.update((items) => items.filter((item) => item.id !== productId));
  }

  /**
   * Updates product quantity
   */
  protected updateQuantity(productId: number, quantity: number): void {
    this.cartItems.update((items) =>
      items.map((item) => (item.id === productId ? { ...item, quantity } : item))
    );
  }

  /**
   * Clears the cart
   */
  protected clearCart(): void {
    this.cartItems.set([]);
  }

  // ============================================================================
  // Form Validation Example
  // ============================================================================

  /**
   * Form field signals
   * Real-world use case: Form validation
   */
  protected emailInput = signal('');
  protected passwordInput = signal('');
  protected confirmPasswordInput = signal('');

  /**
   * Computed signal for email validation
   */
  protected isEmailValid = computed(() => {
    const email = this.emailInput();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  });

  /**
   * Computed signal for password strength
   */
  protected passwordStrength = computed(() => {
    const password = this.passwordInput();
    if (password.length === 0) return 'None';
    if (password.length < 6) return 'Weak';
    if (password.length < 10) return 'Medium';
    if (password.length >= 10 && /[A-Z]/.test(password) && /[0-9]/.test(password)) {
      return 'Strong';
    }
    return 'Medium';
  });

  /**
   * Computed signal for password match validation
   */
  protected passwordsMatch = computed(() => {
    return this.passwordInput().length > 0 && this.passwordInput() === this.confirmPasswordInput();
  });

  /**
   * Computed signal for overall form validation
   */
  protected formValidation = computed((): FormValidation => {
    const errors: string[] = [];

    if (!this.isEmailValid() && this.emailInput().length > 0) {
      errors.push('Invalid email format');
    }

    if (this.passwordInput().length > 0 && this.passwordInput().length < 6) {
      errors.push('Password must be at least 6 characters');
    }

    if (
      this.confirmPasswordInput().length > 0 &&
      this.passwordInput() !== this.confirmPasswordInput()
    ) {
      errors.push('Passwords do not match');
    }

    return {
      isValid:
        errors.length === 0 && this.emailInput().length > 0 && this.passwordInput().length > 0,
      errors,
    };
  });

  // ============================================================================
  // API Data Fetching Example
  // ============================================================================

  /**
   * API response signal
   * Real-world use case: Data fetching and loading states
   */
  protected apiData = signal<ApiResponse<any>>({
    data: null,
    loading: false,
    error: null,
  });

  /**
   * Simulates fetching data from an API
   * Best Practice: Use signals for async state management
   */
  protected fetchData(): void {
    // Set loading state
    this.apiData.set({
      data: null,
      loading: true,
      error: null,
    });

    // Simulate API call
    setTimeout(() => {
      // Simulate random success/failure
      if (Math.random() > 0.3) {
        this.apiData.set({
          data: {
            id: 1,
            title: 'Sample Data',
            description: 'This data was fetched successfully',
            timestamp: new Date().toISOString(),
          },
          loading: false,
          error: null,
        });
      } else {
        this.apiData.set({
          data: null,
          loading: false,
          error: 'Failed to fetch data. Please try again.',
        });
      }
    }, 1500);
  }

  // ============================================================================
  // Effects Example
  // ============================================================================

  /**
   * Effect that logs counter changes
   * Best Practice: Use effects for side effects (logging, analytics, localStorage)
   *
   * Effects run automatically when their dependencies change
   * They are useful for:
   * - Logging and debugging
   * - Analytics tracking
   * - LocalStorage synchronization
   * - External API calls
   */
  private counterEffect = effect(() => {
    const value = this.counter();
    console.log(`Counter changed to: ${value}`);

    // Example: Save to localStorage
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('counter', value.toString());
    }
  });

  /**
   * Effect that tracks cart changes
   */
  private cartEffect = effect(() => {
    const items = this.cartItems();
    const total = this.cartTotal();
    console.log(`Cart updated: ${items.length} items, Total: $${total.toFixed(2)}`);

    // Example: Send analytics event
    // analytics.track('cart_updated', { itemCount: items.length, total });
  });

  // ============================================================================
  // Advanced: Signal Composition
  // ============================================================================

  /**
   * Multiple signals combined
   * Real-world use case: Complex business logic
   */
  protected firstName = signal('John');
  protected lastName = signal('Doe');
  protected title = signal('Mr.');

  /**
   * Computed signal combining multiple signals
   */
  protected fullName = computed(() => {
    return `${this.title()} ${this.firstName()} ${this.lastName()}`;
  });

  /**
   * Updates the full name
   */
  protected updateFullName(first: string, last: string): void {
    this.firstName.set(first);
    this.lastName.set(last);
  }

  // ============================================================================
  // Advanced: Conditional Computed Signals
  // ============================================================================

  /**
   * Theme signal
   */
  protected theme = signal<'light' | 'dark'>('light');

  /**
   * Font size signal
   */
  protected fontSize = signal(16);

  /**
   * Computed signal for CSS variables
   * Best Practice: Use computed for dynamic styling
   */
  protected cssVariables = computed(() => {
    const isDark = this.theme() === 'dark';
    const size = this.fontSize();

    return {
      '--bg-color': isDark ? '#1e1e1e' : '#ffffff',
      '--text-color': isDark ? '#ffffff' : '#000000',
      '--font-size': `${size}px`,
    };
  });

  /**
   * Toggles theme
   */
  protected toggleTheme(): void {
    this.theme.update((current) => (current === 'light' ? 'dark' : 'light'));
  }

  /**
   * Increases font size
   */
  protected increaseFontSize(): void {
    this.fontSize.update((size) => Math.min(size + 2, 24));
  }

  /**
   * Decreases font size
   */
  protected decreaseFontSize(): void {
    this.fontSize.update((size) => Math.max(size - 2, 12));
  }

  // ============================================================================
  // Advanced: Array Signals with Filtering
  // ============================================================================

  /**
   * Todo items signal
   */
  protected todos = signal<Array<{ id: number; text: string; completed: boolean }>>([
    { id: 1, text: 'Learn Angular Signals', completed: true },
    { id: 2, text: 'Build zoneless app', completed: false },
    { id: 3, text: 'Master computed signals', completed: false },
  ]);

  /**
   * Filter signal
   */
  protected todoFilter = signal<'all' | 'active' | 'completed'>('all');

  /**
   * Computed signal for filtered todos
   */
  protected filteredTodos = computed(() => {
    const todos = this.todos();
    const filter = this.todoFilter();

    switch (filter) {
      case 'active':
        return todos.filter((todo) => !todo.completed);
      case 'completed':
        return todos.filter((todo) => todo.completed);
      default:
        return todos;
    }
  });

  /**
   * Computed signal for todo statistics
   */
  protected todoStats = computed(() => {
    const todos = this.todos();
    const total = todos.length;
    const completed = todos.filter((t) => t.completed).length;
    const active = total - completed;

    return { total, completed, active };
  });

  /**
   * Toggles todo completion
   */
  protected toggleTodo(id: number): void {
    this.todos.update((todos) =>
      todos.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo))
    );
  }

  /**
   * Adds a new todo
   */
  protected addTodo(text: string): void {
    const newId = Math.max(...this.todos().map((t) => t.id), 0) + 1;
    this.todos.update((todos) => [...todos, { id: newId, text, completed: false }]);
  }

  /**
   * Removes a todo
   */
  protected removeTodo(id: number): void {
    this.todos.update((todos) => todos.filter((todo) => todo.id !== id));
  }

  /**
   * Sets the filter
   */
  protected setTodoFilter(filter: 'all' | 'active' | 'completed'): void {
    this.todoFilter.set(filter);
  }

  // ============================================================================
  // Utility Methods
  // ============================================================================

  /**
   * Gets the current time as a formatted string
   */
  protected getCurrentTimeString(): string {
    return new Date().toLocaleTimeString();
  }
}
