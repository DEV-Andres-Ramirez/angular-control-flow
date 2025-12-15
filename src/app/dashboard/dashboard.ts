import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

/**
 * Interface for a component card in the dashboard
 */
interface ComponentCard {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  route: string;
  color: string;
  examplesCount: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  tags: string[];
}

/**
 * DashboardComponent - Main landing page for Angular Control Flow Examples
 *
 * This component serves as the central hub for navigating to all the example components.
 * It provides:
 * - Overview of all available examples
 * - Quick navigation to each component
 * - Visual categorization by difficulty and topic
 * - Summary statistics
 *
 * Best Practices Demonstrated:
 * - Clean component organization
 * - Type-safe data structures
 * - Signals for reactive state
 * - Professional UI/UX design
 *
 * @see https://angular.dev/guide/components
 */
@Component({
  selector: 'app-dashboard',
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  /**
   * Application title
   */
  protected readonly appTitle = signal('Angular Control Flow & Signals');

  /**
   * Application subtitle
   */
  protected readonly appSubtitle = signal('Professional Examples for Modern Angular Development');

  /**
   * Component cards for navigation
   * Each card represents a major example component in the application
   */
  protected readonly componentCards = signal<ComponentCard[]>([
    {
      id: 'if',
      title: '@if Control Flow',
      subtitle: 'Conditional Rendering',
      description:
        'Learn how to use the modern @if syntax for conditional rendering with real-world examples including authentication, loading states, and feature flags.',
      icon: '🔀',
      route: '/if',
      color: '#4caf50',
      examplesCount: 7,
      difficulty: 'Beginner',
      tags: ['Control Flow', 'Conditionals', 'Best Practices'],
    },
    {
      id: 'for',
      title: '@for Control Flow',
      subtitle: 'List Iteration',
      description:
        'Master the @for syntax with track expressions, context variables, filtering, sorting, pagination, and nested loops for efficient list rendering.',
      icon: '🔁',
      route: '/for',
      color: '#2196f3',
      examplesCount: 8,
      difficulty: 'Beginner',
      tags: ['Control Flow', 'Lists', 'Performance'],
    },
    {
      id: 'switch',
      title: '@switch Control Flow',
      subtitle: 'Multiple Conditions',
      description:
        'Explore @switch/@case/@default patterns with type-safe implementations for themes, roles, notifications, and complex state machines.',
      icon: '🎛️',
      route: '/switch',
      color: '#ff9800',
      examplesCount: 8,
      difficulty: 'Intermediate',
      tags: ['Control Flow', 'State Management', 'Type Safety'],
    },
    {
      id: 'defer',
      title: '@defer Control Flow',
      subtitle: 'Lazy Loading & Performance',
      description:
        'Advanced lazy loading with all defer triggers, loading states, error handling, prefetching strategies, and real-world optimization patterns.',
      icon: '⚡',
      route: '/defer',
      color: '#9c27b0',
      examplesCount: 14,
      difficulty: 'Advanced',
      tags: ['Performance', 'Lazy Loading', 'Optimization'],
    },
    {
      id: 'signals',
      title: 'Angular Signals',
      subtitle: 'Reactive State Management',
      description:
        'Comprehensive guide to Signals for zoneless applications including signal(), computed(), effect(), and real-world patterns for forms, carts, and data fetching.',
      icon: '📡',
      route: '/signals',
      color: '#f44336',
      examplesCount: 9,
      difficulty: 'Intermediate',
      tags: ['Signals', 'Zoneless', 'Reactivity'],
    },
  ]);

  /**
   * Computed total examples count
   */
  protected readonly totalExamples = signal(
    this.componentCards().reduce((sum, card) => sum + card.examplesCount, 0)
  );

  /**
   * Feature highlights
   */
  protected readonly features = signal([
    {
      icon: '✨',
      title: 'Modern Syntax',
      description: 'All examples use Angular 17+ control flow syntax',
    },
    {
      icon: '📚',
      title: 'Comprehensive Comments',
      description: 'Every line of code is professionally documented',
    },
    {
      icon: '🎯',
      title: 'Real-World Examples',
      description: 'Practical use cases from production applications',
    },
    {
      icon: '⚡',
      title: 'Performance Optimized',
      description: 'Best practices for fast, efficient applications',
    },
    {
      icon: '🔒',
      title: 'Type Safe',
      description: 'Full TypeScript support with strict typing',
    },
    {
      icon: '🎨',
      title: 'Professional Design',
      description: 'Clean, modern UI with responsive layouts',
    },
  ]);

  /**
   * Gets the difficulty badge class
   */
  protected getDifficultyClass(difficulty: string): string {
    const classMap: Record<string, string> = {
      Beginner: 'difficulty-beginner',
      Intermediate: 'difficulty-intermediate',
      Advanced: 'difficulty-advanced',
    };
    return classMap[difficulty] || '';
  }
}
