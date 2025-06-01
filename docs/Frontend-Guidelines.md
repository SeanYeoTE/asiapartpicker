# Frontend Guidelines

## Purpose

To ensure design consistency, maintainability, and exceptional user experience across all devices.

## Design Principles

- **Clarity Over Complexity:** Interface should always prioritize simplicity and ease of understanding for novice users.
- **Mobile-First Design:** Begin with mobile layout and progressively enhance for larger screens.
- **Responsive Design:** Use flexible grid systems and relative units to support all screen sizes.
- **Design Consistency:** Use a centralized design system for color schemes, typography, and component usage.

## Design Stack

- **Framework:** React with Next.js (SSR + SEO benefits)
- **Styling:** Tailwind CSS with shadcn/ui for prebuilt accessible components
- **State Management:** Context API or Zustand (depending on complexity)
- **UI Libraries:**
  - Headless UI (for dropdowns, modals, etc.)
  - Lucide Icons (iconography)
  - Framer Motion (animations)
- **Form Handling:** React Hook Form + Zod for validation

## Core UI Components

- Chat Interface with AI Assistant
- Real-Time Build Summary Panel
- Component Comparison Grid with Filters
- Compatibility and Warning Banner
- Budget Tracker Slider