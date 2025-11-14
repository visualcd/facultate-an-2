# Authentication Components

This directory contains the authentication components for the Fitness and Nutrition Journal application.

## Components

### LoginForm
- Form for user authentication
- Client-side validation with Zod
- Email and password fields
- Error handling and loading states
- Link to registration page

### RegisterForm
- Form for new user registration
- Client-side validation with Zod
- Email, password, and password confirmation fields
- Password matching validation
- Error handling and loading states
- Link to login page

## Usage

```tsx
import LoginForm from '@/components/auth/LoginForm';
import RegisterForm from '@/components/auth/RegisterForm';

// In your page component
<LoginForm />
<RegisterForm />
```

## Validation Rules

- Email: Must be a valid email format
- Password: Minimum 6 characters
- Confirm Password: Must match the password field

## Features

- ✅ React Hook Form for form management
- ✅ Zod schema validation
- ✅ Client-side validation with error messages
- ✅ Loading states during submission
- ✅ Error handling with user-friendly messages
- ✅ Responsive design with Tailwind CSS
- ✅ Accessibility features (labels, ARIA attributes)
