import { Routes } from '@angular/router';

/**
 * Application Routes Configuration
 *
 * This file defines the routing structure for the Angular Control Flow demonstration app.
 * All routes use lazy loading to optimize initial bundle size and improve performance.
 *
 * Route Structure:
 * - '' (root) → Dashboard (default landing page)
 * - 'if' → If component (conditional rendering examples)
 * - 'for' → For component (list iteration examples)
 * - 'switch' → Switch component (multiple conditions examples)
 * - 'defer' → AdvancedDefer component (lazy loading examples)
 * - 'signals' → Signals component (reactive state management examples)
 *
 * Best Practice: Use lazy loading for all routes to reduce initial bundle size
 * and improve Time to Interactive (TTI) metrics.
 *
 * @see https://angular.dev/guide/routing
 */
export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./dashboard/dashboard').then((m) => m.Dashboard),
    title: 'Dashboard - Angular Control Flow Examples',
  },
  {
    path: 'if',
    loadComponent: () => import('./if/if').then((m) => m.If),
    title: '@if - Conditional Rendering',
  },
  {
    path: 'for',
    loadComponent: () => import('./for/for').then((m) => m.For),
    title: '@for - List Iteration',
  },
  {
    path: 'switch',
    loadComponent: () => import('./switch/switch').then((m) => m.Switch),
    title: '@switch - Multiple Conditions',
  },
  {
    path: 'defer',
    loadComponent: () => import('./advanced-defer/advanced-defer').then((m) => m.AdvancedDefer),
    title: '@defer - Lazy Loading',
  },
  {
    path: 'signals',
    loadComponent: () => import('./signals/signals').then((m) => m.Signals),
    title: 'Signals - Reactive State Management',
  },
  {
    path: '**',
    redirectTo: '',
    pathMatch: 'full',
  },
];
