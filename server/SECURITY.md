# Security Implementation

This document describes the security measures implemented in the Fitness and Nutrition Journal API.

## Security Features

### 1. Rate Limiting

Rate limiting is implemented using `@fastify/rate-limit` to prevent brute force attacks and API abuse.

**Global Rate Limits:**
- 100 requests per 15 minutes per IP address

**Authentication Endpoints:**
- `/api/auth/register`: 5 requests per 15 minutes
- `/api/auth/login`: 5 requests per 15 minutes

**Configuration:**
```typescript
// Located in: src/config/security.ts
rateLimit: {
  global: {
    max: 100,
    timeWindow: '15 minutes',
  },
  auth: {
    max: 5,
    timeWindow: '15 minutes',
  },
}
```

### 2. CORS (Cross-Origin Resource Sharing)

CORS is configured to allow requests only from the trusted client application.

**Configuration:**
```typescript
cors: {
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}
```

**Environment Variable:**
- `CLIENT_URL`: Set this to your frontend URL in production

### 3. Security Headers (Helmet)

Security headers are configured using `@fastify/helmet` to protect against common web vulnerabilities.

**Headers Configured:**
- Content Security Policy (CSP)
- HTTP Strict Transport Security (HSTS)
- X-Content-Type-Options
- X-Frame-Options
- X-XSS-Protection

**Configuration:**
```typescript
helmet: {
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", 'data:', 'https:'],
    },
  },
  hsts: {
    maxAge: 31536000, // 1 year
    includeSubDomains: true,
    preload: true,
  },
}
```

### 4. Input Sanitization

Input sanitization middleware protects against SQL injection and XSS attacks.

**Features:**
- Detects and blocks SQL injection patterns
- Detects and blocks XSS patterns
- HTML entity encoding for string inputs
- Applied to all request bodies, query parameters, and URL parameters

**Implementation:**
```typescript
// Located in: src/middleware/sanitization.ts
// Automatically applied to all routes via preHandler hook
```

**Note:** Prisma ORM provides built-in protection against SQL injection through parameterized queries. The sanitization middleware adds an extra layer of defense.

### 5. JWT Authentication

JWT (JSON Web Tokens) are used for stateless authentication.

**Configuration:**
- Algorithm: HS256
- Expiration: 7 days
- Secret: Configured via `JWT_SECRET` environment variable

**Protected Routes:**
All routes except `/api/auth/register` and `/api/auth/login` require JWT authentication.

**Implementation:**
```typescript
// JWT middleware applied via preHandler
preHandler: jwtAuthMiddleware
```

### 6. Password Security

**Password Requirements:**
- Minimum 8 characters
- At least one letter
- At least one number

**Password Storage:**
- Passwords are hashed using bcrypt with 10 salt rounds
- Plain text passwords are never stored

**Validation:**
```typescript
// Located in: src/middleware/sanitization.ts
isValidPassword(password: string): boolean
```

### 7. Authorization

All protected endpoints verify that users can only access their own data.

**Implementation:**
- User ID is extracted from JWT token
- All database queries filter by user ID
- Prevents unauthorized access to other users' data

**Example:**
```typescript
const userId = request.user.id;
const workouts = await workoutService.getWorkouts(userId, filters);
```

## Environment Variables

Required security-related environment variables:

```bash
# JWT Secret (REQUIRED in production)
JWT_SECRET=your-secure-random-secret-key

# Client URL for CORS
CLIENT_URL=https://your-frontend-domain.com

# Database URL (with SSL in production)
DATABASE_URL=postgresql://user:password@host:port/database?sslmode=require
```

## Security Best Practices

### Production Deployment

1. **Always use HTTPS** in production
2. **Set strong JWT_SECRET** - Use a cryptographically secure random string
3. **Enable database SSL** - Add `?sslmode=require` to DATABASE_URL
4. **Configure proper CORS** - Set CLIENT_URL to your actual frontend domain
5. **Use environment variables** - Never commit secrets to version control
6. **Regular updates** - Keep dependencies up to date
7. **Monitor logs** - Review security logs regularly

### Development

1. Use `.env` file for local development (never commit this file)
2. Use different JWT secrets for development and production
3. Test rate limiting with realistic scenarios
4. Validate all user inputs

## Security Validation

The application validates security configuration on startup:

```typescript
// Located in: src/config/security.ts
validateSecurityConfig()
```

This ensures:
- Required environment variables are set in production
- JWT_SECRET is not using the default value in production

## Logging

All security-related events are logged:
- Failed login attempts
- Rate limit violations
- Invalid tokens
- Authorization failures

Logs are structured using Pino logger for easy analysis.

## Testing Security

### Test Rate Limiting
```bash
# Should fail after 5 attempts
for i in {1..10}; do
  curl -X POST http://localhost:3001/api/auth/login \
    -H "Content-Type: application/json" \
    -d '{"email":"test@example.com","password":"wrong"}'
done
```

### Test JWT Authentication
```bash
# Should return 401 Unauthorized
curl http://localhost:3001/api/profile

# Should succeed with valid token
curl http://localhost:3001/api/profile \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Test Input Sanitization
```bash
# Should be rejected
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"<script>alert(1)</script>"}'
```

## Reporting Security Issues

If you discover a security vulnerability, please email security@example.com instead of using the issue tracker.

## References

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Fastify Security Best Practices](https://www.fastify.io/docs/latest/Guides/Security/)
- [JWT Best Practices](https://tools.ietf.org/html/rfc8725)
