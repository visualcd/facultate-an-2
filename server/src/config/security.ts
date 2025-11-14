/**
 * Security Configuration
 * Centralized security settings for rate limiting, CORS, and other security features
 */

export const securityConfig = {
  // Rate limiting configuration
  rateLimit: {
    global: {
      max: 100, // Maximum requests per window
      timeWindow: '15 minutes', // Time window for rate limiting
    },
    auth: {
      max: 5, // Maximum login/register attempts
      timeWindow: '15 minutes',
    },
    api: {
      max: 50, // Maximum API requests per window
      timeWindow: '1 minute',
    },
  },

  // CORS configuration
  cors: {
    origin: process.env.CLIENT_URL || 'http://localhost:3000',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    exposedHeaders: ['Content-Length', 'X-Request-Id'],
    maxAge: 86400, // 24 hours
  },

  // JWT configuration
  jwt: {
    secret: process.env.JWT_SECRET || 'your-secret-key-change-in-production',
    expiresIn: '7d',
    algorithm: 'HS256' as const,
  },

  // Helmet security headers configuration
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
  },

  // Input sanitization patterns
  sanitization: {
    // Patterns to detect potential SQL injection attempts
    sqlInjectionPatterns: [
      /(\b(SELECT|INSERT|UPDATE|DELETE|DROP|CREATE|ALTER|EXEC|EXECUTE)\b)/gi,
      /(--|\;|\/\*|\*\/|xp_|sp_)/gi,
      /(\bOR\b.*=.*|1=1|'=')/gi,
    ],
    // Patterns to detect XSS attempts
    xssPatterns: [
      /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
      /javascript:/gi,
      /on\w+\s*=/gi,
    ],
  },
};

/**
 * Validate that required environment variables are set
 */
export function validateSecurityConfig(): void {
  const requiredEnvVars = ['JWT_SECRET'];
  const missingVars = requiredEnvVars.filter(
    (varName) => !process.env[varName]
  );

  if (missingVars.length > 0 && process.env.NODE_ENV === 'production') {
    throw new Error(
      `Missing required environment variables: ${missingVars.join(', ')}`
    );
  }

  if (process.env.NODE_ENV === 'production' && 
      process.env.JWT_SECRET === 'your-secret-key-change-in-production') {
    throw new Error('JWT_SECRET must be changed in production');
  }
}
