# SprintFlow — Sprint Management Dashboard

SprintFlow is a frontend-only sprint management dashboard built with React, TypeScript, and Vite. It demonstrates authentication, task management, state management, drag-and-drop, analytics, and notifications.

## Features

- Authentication with DummyJSON
- Protected routes and session persistence
- Access/refresh token handling with automatic refresh and retry
- Dashboard with sprint/task overview
- Kanban board:
  - Backlog
  - In Progress
  - Review
  - Done
- Drag-and-drop and task reordering with `@dnd-kit`
- Create, edit, delete tasks and add comments
- localStorage persistence for mock backend operations
- Analytics with Recharts
- Notification polling with TanStack Query
- Zustand-based global state management
- Responsive Tailwind CSS UI
- Route-level code splitting with React.lazy/Suspense

## Tech Stack

- React + TypeScript
- Vite
- React Router
- TanStack Query
- Zustand
- Tailwind CSS
- @dnd-kit
- Recharts
- Vitest + React Testing Library

## Architecture

```text
UI
 ↓
Feature Hooks
 ↓
Service Layer
 ↓
Mock / External APIs

- TanStack Query: Manages server-style state (caching, synchronization).
- Zustand: Manages shared client state (authentication, board ordering, notifications).
- Data Persistence: The provided mock-data.json remains read-only. Since there is no backend, localStorage simulates persistence for all user-generated changes.  

```

## Setup

### Installation
```bash
pnpm install

```

### Development
```bash
pnpm run dev
```
### Build
```bash
pnpm run build
```
### Test
```bash
pnpm run test

```

## Setup

/login: User authentication page.
/dashboard: Overview of sprint progress.
/board: Interactive Kanban board.
/analytics: Task and performance metrics.
/ Redirects: automatically to /dashboard.  

``

## Author
### Daniyal khan