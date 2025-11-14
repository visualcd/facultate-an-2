# Layout Components

This directory contains the main layout components for the application, implementing a responsive design that adapts to different screen sizes.

## Components

### Navigation.tsx
The main navigation bar that appears at the top of all pages.

**Features:**
- Sticky header that stays at the top when scrolling
- Responsive hamburger menu for mobile devices
- Dynamic navigation items based on authentication state
- Active link highlighting
- User email display and logout button for authenticated users

**Responsive Behavior:**
- **Mobile (< 768px)**: Hamburger menu with collapsible navigation
- **Tablet & Desktop (≥ 768px)**: Horizontal navigation bar with all items visible

### Sidebar.tsx
A sidebar navigation component for quick access to main sections.

**Features:**
- Only visible for authenticated users
- Icon-based navigation with labels
- Active section highlighting
- Smooth transitions and hover effects

**Responsive Behavior:**
- **Mobile (< 768px)**: Hidden (navigation via top menu only)
- **Tablet (768px - 1024px)**: Collapsed sidebar (icons + small labels, 80px width)
- **Desktop (> 1024px)**: Full sidebar (icons + full labels, 256px width)

## Layout Structure

The main layout (`app/layout.tsx`) implements a flexible structure:

```
┌─────────────────────────────────────┐
│         Navigation Bar              │ (Sticky, full width)
├──────────┬──────────────────────────┤
│          │                          │
│ Sidebar  │    Main Content Area     │
│ (hidden  │    (Responsive padding)  │
│  mobile) │                          │
│          │                          │
└──────────┴──────────────────────────┘
```

## Responsive Breakpoints

Following Tailwind CSS conventions:

- **Mobile**: `< 768px` (sm)
  - No sidebar
  - Hamburger menu
  - Full-width content
  
- **Tablet**: `768px - 1024px` (md to lg)
  - Collapsed sidebar (80px)
  - Horizontal navigation
  - Content with left margin
  
- **Desktop**: `> 1024px` (lg+)
  - Full sidebar (256px)
  - Horizontal navigation
  - Content with left margin

## Accessibility Features

- ARIA labels for interactive elements
- Keyboard navigation support
- Focus indicators on all interactive elements
- Screen reader friendly text
- Semantic HTML structure

## Usage

The layout components are automatically included in the root layout and don't need to be imported in individual pages.

For custom active section highlighting in the Sidebar:
```tsx
<Sidebar activeSection="/custom-path" />
```

## Styling

All components use Tailwind CSS utility classes for consistent styling and easy customization. The color scheme follows:

- Primary: Blue (blue-600, blue-700)
- Background: White/Gray (gray-50, gray-100)
- Text: Gray scale (gray-600, gray-700, gray-900)
- Accent: Red for logout (red-600, red-700)
