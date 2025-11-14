import Fastify from 'fastify';
import cors from '@fastify/cors';
import jwt from '@fastify/jwt';
import helmet from '@fastify/helmet';
import rateLimit from '@fastify/rate-limit';
import { errorHandler } from './middleware/errorHandler';
import { sanitizationMiddleware } from './middleware/sanitization';
import { securityConfig, validateSecurityConfig } from './config/security';
import { authRoutes } from './routes/auth';
import { profileRoutes } from './routes/profile';
import { workoutRoutes } from './routes/workout';
import { mealRoutes } from './routes/meal';
import { analyticsRoutes } from './routes/analytics';

// Validate security configuration on startup
validateSecurityConfig();

// Configure Pino logger with structured format
const server = Fastify({
  logger: {
    level: process.env.LOG_LEVEL || 'info',
    transport: process.env.NODE_ENV === 'development' ? {
      target: 'pino-pretty',
      options: {
        translateTime: 'HH:MM:ss Z',
        ignore: 'pid,hostname',
        colorize: true,
      },
    } : undefined,
    serializers: {
      req(request) {
        return {
          method: request.method,
          url: request.url,
          headers: {
            host: request.headers.host,
            'user-agent': request.headers['user-agent'],
          },
          remoteAddress: request.ip,
          remotePort: request.socket?.remotePort,
        };
      },
      res(reply) {
        return {
          statusCode: reply.statusCode,
        };
      },
    },
  },
});

// Register security plugins
// 1. Helmet - Security headers
server.register(helmet, securityConfig.helmet);

// 2. CORS - Cross-Origin Resource Sharing
server.register(cors, securityConfig.cors);

// 3. Rate Limiting - Prevent brute force attacks
server.register(rateLimit, {
  global: true,
  max: securityConfig.rateLimit.global.max,
  timeWindow: securityConfig.rateLimit.global.timeWindow,
  errorResponseBuilder: (request, context) => {
    return {
      statusCode: 429,
      error: 'Too Many Requests',
      message: `Rate limit exceeded. Please try again later.`,
      retryAfter: context.ttl,
    };
  },
});

// 4. JWT Authentication
server.register(jwt, {
  secret: securityConfig.jwt.secret,
  sign: {
    expiresIn: securityConfig.jwt.expiresIn,
    algorithm: securityConfig.jwt.algorithm,
  },
});

// Register global input sanitization middleware
server.addHook('preHandler', sanitizationMiddleware);

// Register routes
server.register(authRoutes);
server.register(profileRoutes);
server.register(workoutRoutes);
server.register(mealRoutes);
server.register(analyticsRoutes);

// Add request logging hooks
server.addHook('onRequest', async (request, reply) => {
  (request as any).startTime = Date.now();
  request.log.info({
    method: request.method,
    url: request.url,
    userAgent: request.headers['user-agent'],
  }, 'Incoming request');
});

server.addHook('onResponse', async (request, reply) => {
  const responseTime = Date.now() - ((request as any).startTime || Date.now());
  request.log.info({
    method: request.method,
    url: request.url,
    statusCode: reply.statusCode,
    responseTime: `${responseTime}ms`,
  }, 'Request completed');
});

// Register error handler
server.setErrorHandler(errorHandler);

// Health check route
server.get('/health', async (request, reply) => {
  request.log.debug('Health check requested');
  return { status: 'ok', timestamp: new Date().toISOString() };
});

// Start server
const start = async () => {
  try {
    const port = parseInt(process.env.PORT || '3001', 10);
    const host = process.env.HOST || '0.0.0.0';
    
    await server.listen({ port, host });
    
    server.log.info({
      port,
      host,
      nodeEnv: process.env.NODE_ENV || 'development',
      logLevel: process.env.LOG_LEVEL || 'info',
    }, 'Server started successfully');
  } catch (err) {
    server.log.error({
      err,
      message: 'Failed to start server',
    }, 'Server startup error');
    process.exit(1);
  }
};

// Handle graceful shutdown
process.on('SIGINT', async () => {
  server.log.info('SIGINT received, shutting down gracefully');
  await server.close();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  server.log.info('SIGTERM received, shutting down gracefully');
  await server.close();
  process.exit(0);
});

start();
