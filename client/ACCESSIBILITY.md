# Accessibility Implementation Guide

This document outlines the accessibility features implemented in the Fitness and Nutrition Journal application to ensure WCAG 2.1 Level AA compliance.

## Overview

The application has been designed with accessibility as a core principle, ensuring that all users, including those using assistive technologies, can effectively use the application.

## Implemented Features

### 1. Skip Navigation Links (WCAG 2.4.1 - Level A)

**Location:** `client/components/layout/SkipNavigation.tsx`

- Provides a "Skip to main content" link that appears on keyboard focus
- Allows keyboard users to bypass repetitive navigation
- Positioned at the top of the page and becomes visible when focused

**Usage:**
```tsx
import SkipNavigation from '@/components/layout/SkipNavigation';

// In layout
<SkipNavigation />
```

### 2. Keyboard Navigation (WCAG 2.1.1 - Level A)

All interactive elements are fully keyboard accessible:

- **Tab Order:** Logical tab order throughout the application
- **Focus Indicators:** Visible focus indicators on all interactive elements
- **Keyboard Shortcuts:** Standard keyboard interactions (Enter, Space, Escape, Arrow keys)

**Implementation:**
- All buttons, links, and form controls are keyboard accessible
- Custom focus styles defined in `globals.css`
- Focus-visible pseudo-class used to show focus only for keyboard users

### 3. ARIA Labels and Landmarks (WCAG 1.3.1, 4.1.2 - Level A)

**Semantic HTML and ARIA:**
- `<nav>` with `role="navigation"` and `aria-label`
- `<main>` with `role="main"` and `aria-label`
- `<aside>` with `role="complementary"` and `aria-label`
- Form elements with proper `aria-label`, `aria-describedby`, and `aria-invalid`

**Examples:**
```tsx
// Navigation
<nav role="navigation" aria-label="Navigare principală">

// Main content
<main id="main-content" role="main" aria-label="Conținut principal">

// Form fields
<input
  id="email"
  aria-required="true"
  aria-invalid={errors.email ? 'true' : 'false'}
  aria-describedby={errors.email ? 'email-error' : undefined}
/>
```

### 4. Form Accessibility

**All forms include:**
- Proper `<label>` elements associated with inputs via `htmlFor`/`id`
- Required field indicators with `aria-label="obligatoriu"`
- Error messages with `role="alert"` and `aria-live="polite"`
- Field validation states with `aria-invalid`
- Error descriptions linked via `aria-describedby`
- Form-level labels with `aria-label`

**Example:**
```tsx
<form aria-label="Formular de autentificare" noValidate>
  <label htmlFor="email">
    Email <span aria-label="obligatoriu">*</span>
  </label>
  <input
    id="email"
    type="email"
    required
    aria-required="true"
    aria-invalid={errors.email ? 'true' : 'false'}
    aria-describedby={errors.email ? 'email-error' : undefined}
  />
  {errors.email && (
    <p id="email-error" role="alert">
      {errors.email.message}
    </p>
  )}
</form>
```

### 5. Color Contrast (WCAG 1.4.3 - Level AA)

**Minimum contrast ratios:**
- Normal text: 4.5:1
- Large text: 3:1
- UI components: 3:1

**Implementation:**
- Text colors adjusted to meet WCAG AA standards
- `.text-gray-600`: #4b5563 (sufficient contrast on white)
- `.text-gray-700`: #374151 (sufficient contrast on white)
- Error messages: Red text on light red background with sufficient contrast
- Success messages: Green text on light green background with sufficient contrast

### 6. Focus Indicators (WCAG 2.4.7 - Level AA)

**Visible focus styles:**
```css
*:focus-visible {
  outline: 2px solid var(--focus-ring);
  outline-offset: 2px;
}

button:focus-visible,
a:focus-visible,
input:focus-visible,
select:focus-visible,
textarea:focus-visible {
  outline: 2px solid var(--focus-ring);
  outline-offset: 2px;
  box-shadow: 0 0 0 3px var(--focus-ring-offset), 0 0 0 5px var(--focus-ring);
}
```

### 7. Screen Reader Support

**Screen reader only content:**
```css
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}
```

**Usage:**
- Hidden labels for icon-only buttons
- Additional context for screen reader users
- Skip navigation links

### 8. Live Regions (WCAG 4.1.3 - Level AA)

**Dynamic content announcements:**
```tsx
// Error messages
<div role="alert" aria-live="polite">
  {error}
</div>

// Success messages
<div role="status" aria-live="polite">
  {successMessage}
</div>
```

### 9. Loading States

**Accessible loading indicators:**
```tsx
<button
  type="submit"
  disabled={isLoading}
  aria-busy={isLoading}
>
  {isLoading ? 'Se încarcă...' : 'Trimite'}
</button>
```

### 10. Navigation States

**Current page indication:**
```tsx
<Link
  href="/profile"
  aria-current={isActive('/profile') ? 'page' : undefined}
>
  Profil
</Link>
```

### 11. Reduced Motion Support (WCAG 2.3.3 - Level AAA)

**Respects user preferences:**
```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

### 12. High Contrast Mode Support

**Enhanced visibility:**
```css
@media (prefers-contrast: high) {
  * {
    border-color: currentColor !important;
  }
  
  button,
  a {
    outline: 2px solid currentColor;
  }
}
```

## Testing Checklist

### Keyboard Navigation
- [ ] All interactive elements are reachable via Tab key
- [ ] Tab order is logical and follows visual flow
- [ ] Focus indicators are clearly visible
- [ ] No keyboard traps exist
- [ ] Skip navigation link works correctly

### Screen Reader Testing
- [ ] All images have appropriate alt text
- [ ] Form labels are properly associated
- [ ] Error messages are announced
- [ ] Dynamic content changes are announced
- [ ] Landmarks are properly identified

### Color and Contrast
- [ ] Text meets minimum contrast ratios
- [ ] UI components meet contrast requirements
- [ ] Information is not conveyed by color alone
- [ ] Focus indicators are visible

### Forms
- [ ] All form fields have labels
- [ ] Required fields are indicated
- [ ] Error messages are clear and helpful
- [ ] Validation errors are announced
- [ ] Success messages are announced

## Tools for Testing

### Automated Testing
- **axe DevTools:** Browser extension for accessibility testing
- **WAVE:** Web accessibility evaluation tool
- **Lighthouse:** Built into Chrome DevTools

### Manual Testing
- **Keyboard only:** Navigate using only keyboard
- **Screen readers:**
  - NVDA (Windows)
  - JAWS (Windows)
  - VoiceOver (macOS/iOS)
  - TalkBack (Android)

### Browser Testing
- Test in multiple browsers (Chrome, Firefox, Safari, Edge)
- Test on different devices (desktop, tablet, mobile)
- Test with different zoom levels (up to 200%)

## Best Practices

1. **Always use semantic HTML** - Use appropriate HTML elements for their intended purpose
2. **Provide text alternatives** - All non-text content should have text alternatives
3. **Ensure keyboard accessibility** - All functionality must be available via keyboard
4. **Use ARIA appropriately** - Only use ARIA when semantic HTML is insufficient
5. **Test with real users** - Include users with disabilities in testing
6. **Keep it simple** - Simple, clear interfaces are more accessible
7. **Provide clear feedback** - Users should always know what's happening
8. **Be consistent** - Consistent patterns are easier to learn and use

## Resources

- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [MDN Accessibility](https://developer.mozilla.org/en-US/docs/Web/Accessibility)
- [WebAIM](https://webaim.org/)
- [A11y Project](https://www.a11yproject.com/)
- [ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/)

## Maintenance

Accessibility is an ongoing process. When adding new features:

1. Review this guide
2. Use semantic HTML
3. Add appropriate ARIA labels
4. Test with keyboard
5. Test with screen reader
6. Verify color contrast
7. Update this documentation if needed
