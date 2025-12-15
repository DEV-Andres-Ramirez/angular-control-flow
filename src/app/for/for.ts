import { Component, computed, signal } from '@angular/core';

/**
 * Interface for Product items
 * Best Practice: Define interfaces for type safety and better IDE support
 */
interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  inStock: boolean;
}

/**
 * Interface for User items
 * Demonstrates working with complex objects in loops
 */
interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'user' | 'guest';
  active: boolean;
}

/**
 * Interface for Task items with nested structure
 * Shows how to handle nested data in @for loops
 */
interface Task {
  id: number;
  title: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  tags: string[];
}

/**
 * ForComponent - Demonstrates the modern @for control flow syntax in Angular 17+
 *
 * This component showcases best practices for using @for loops including:
 * - Proper track functions for performance optimization
 * - Working with primitive arrays
 * - Iterating over complex objects
 * - Using $index, $first, $last, $even, $odd context variables
 * - Handling empty states with @empty
 * - Filtering and sorting with computed signals
 * - Nested loops
 * - Real-world use cases (product lists, user management, task tracking)
 *
 * @see https://angular.dev/guide/templates/control-flow#for-block
 */
@Component({
  selector: 'app-for',
  imports: [],
  templateUrl: './for.html',
  styleUrl: './for.scss',
})
export class For {
  // ============================================================================
  // Simple Arrays - Primitive Types
  // ============================================================================

  /**
   * Simple string array for basic iteration examples
   * Best Practice: Use descriptive variable names
   */
  protected names = signal<string[]>(['Andres', 'Carlos', 'Max', 'Vanessa']);

  /**
   * Number array to demonstrate index-based operations
   */
  protected scores = signal<number[]>([95, 87, 92, 78, 88, 91]);

  /**
   * Color array for visual examples
   */
  protected colors = signal<string[]>(['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8']);

  /**
   * Adds a new name to the array
   * Best Practice: Immutable updates with signal.update()
   */
  protected addName(name: string): void {
    if (name.trim()) {
      this.names.update((current) => [...current, name.trim()]);
    }
  }

  /**
   * Removes a name from the array
   * Best Practice: Use filter for immutable removal
   */
  protected removeName(nameToRemove: string): void {
    this.names.update((current) => current.filter((name) => name !== nameToRemove));
  }

  // ============================================================================
  // Complex Objects - Product List
  // ============================================================================

  /**
   * Product catalog demonstrating iteration over complex objects
   * Real-world use case: E-commerce product listing
   */
  protected products = signal<Product[]>([
    { id: 1, name: 'Laptop', price: 999, category: 'Electronics', inStock: true },
    { id: 2, name: 'Mouse', price: 25, category: 'Electronics', inStock: true },
    { id: 3, name: 'Keyboard', price: 75, category: 'Electronics', inStock: false },
    { id: 4, name: 'Monitor', price: 299, category: 'Electronics', inStock: true },
    { id: 5, name: 'Desk Chair', price: 199, category: 'Furniture', inStock: true },
    { id: 6, name: 'Desk Lamp', price: 45, category: 'Furniture', inStock: false },
  ]);

  /**
   * Selected category filter
   * Demonstrates filtering with computed signals
   */
  protected selectedCategory = signal<string>('All');

  /**
   * Filtered products based on selected category
   * Best Practice: Use computed() for derived data to maintain reactivity
   */
  protected filteredProducts = computed(() => {
    const category = this.selectedCategory();
    const allProducts = this.products();

    if (category === 'All') {
      return allProducts;
    }

    return allProducts.filter((product) => product.category === category);
  });

  /**
   * Get unique categories from products
   * Used for filter dropdown
   */
  protected categories = computed(() => {
    const cats = this.products().map((p) => p.category);
    return ['All', ...new Set(cats)];
  });

  /**
   * Updates the selected category filter
   */
  protected setCategory(category: string): void {
    this.selectedCategory.set(category);
  }

  /**
   * Toggles product stock status
   * Demonstrates updating items in an array
   */
  protected toggleStock(productId: number): void {
    this.products.update((current) =>
      current.map((product) =>
        product.id === productId ? { ...product, inStock: !product.inStock } : product
      )
    );
  }

  // ============================================================================
  // User Management - Complex Object Array
  // ============================================================================

  /**
   * User list demonstrating role-based rendering
   * Real-world use case: Admin dashboard user management
   */
  protected users = signal<User[]>([
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'admin', active: true },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'user', active: true },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'user', active: false },
    { id: 4, name: 'Alice Williams', email: 'alice@example.com', role: 'guest', active: true },
  ]);

  /**
   * Toggles user active status
   * Best Practice: Immutable updates preserve reactivity
   */
  protected toggleUserStatus(userId: number): void {
    this.users.update((current) =>
      current.map((user) => (user.id === userId ? { ...user, active: !user.active } : user))
    );
  }

  /**
   * Deletes a user from the list
   */
  protected deleteUser(userId: number): void {
    this.users.update((current) => current.filter((user) => user.id !== userId));
  }

  // ============================================================================
  // Task List with Nested Arrays
  // ============================================================================

  /**
   * Task list demonstrating nested data structures
   * Real-world use case: Project management / Todo application
   */
  protected tasks = signal<Task[]>([
    {
      id: 1,
      title: 'Implement user authentication',
      completed: true,
      priority: 'high',
      tags: ['security', 'backend'],
    },
    {
      id: 2,
      title: 'Design dashboard UI',
      completed: false,
      priority: 'medium',
      tags: ['ui', 'design'],
    },
    {
      id: 3,
      title: 'Write unit tests',
      completed: false,
      priority: 'high',
      tags: ['testing', 'quality'],
    },
    {
      id: 4,
      title: 'Update documentation',
      completed: false,
      priority: 'low',
      tags: ['docs'],
    },
  ]);

  /**
   * Toggles task completion status
   */
  protected toggleTask(taskId: number): void {
    this.tasks.update((current) =>
      current.map((task) => (task.id === taskId ? { ...task, completed: !task.completed } : task))
    );
  }

  /**
   * Completed tasks count
   * Demonstrates computed values from arrays
   */
  protected completedTasksCount = computed(() => {
    return this.tasks().filter((task) => task.completed).length;
  });

  /**
   * Total tasks count
   */
  protected totalTasksCount = computed(() => {
    return this.tasks().length;
  });

  // ============================================================================
  // Sorting and Ordering
  // ============================================================================

  /**
   * Sort direction for product list
   */
  protected sortDirection = signal<'asc' | 'desc'>('asc');

  /**
   * Sorted products by price
   * Best Practice: Keep sorting logic in computed signals
   */
  protected sortedProducts = computed(() => {
    const products = [...this.filteredProducts()];
    const direction = this.sortDirection();

    return products.sort((a, b) => {
      return direction === 'asc' ? a.price - b.price : b.price - a.price;
    });
  });

  /**
   * Toggles sort direction
   */
  protected toggleSort(): void {
    this.sortDirection.update((current) => (current === 'asc' ? 'desc' : 'asc'));
  }

  // ============================================================================
  // Pagination Example
  // ============================================================================

  /**
   * Current page for pagination
   */
  protected currentPage = signal<number>(1);

  /**
   * Items per page
   */
  protected itemsPerPage = signal<number>(3);

  /**
   * Paginated products
   * Best Practice: Implement pagination with computed signals
   */
  protected paginatedProducts = computed(() => {
    const products = this.sortedProducts();
    const page = this.currentPage();
    const perPage = this.itemsPerPage();

    const startIndex = (page - 1) * perPage;
    const endIndex = startIndex + perPage;

    return products.slice(startIndex, endIndex);
  });

  /**
   * Total pages count
   */
  protected totalPages = computed(() => {
    return Math.ceil(this.sortedProducts().length / this.itemsPerPage());
  });

  /**
   * Navigates to next page
   */
  protected nextPage(): void {
    this.currentPage.update((current) => Math.min(current + 1, this.totalPages()));
  }

  /**
   * Navigates to previous page
   */
  protected previousPage(): void {
    this.currentPage.update((current) => Math.max(current - 1, 1));
  }

  /**
   * Goes to specific page
   */
  protected goToPage(page: number): void {
    this.currentPage.set(page);
  }

  // ============================================================================
  // Empty State Example
  // ============================================================================

  /**
   * Empty array to demonstrate @empty block
   */
  protected emptyList = signal<string[]>([]);

  /**
   * Adds item to empty list
   */
  protected addToEmptyList(item: string): void {
    if (item.trim()) {
      this.emptyList.update((current) => [...current, item.trim()]);
    }
  }
}
