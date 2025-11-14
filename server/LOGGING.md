# Logging Implementation

This document describes the logging and monitoring implementation for the Fitness and Nutrition Journal API.

## Overview

The application uses **Pino**, a high-performance JSON logger for Node.js, integrated with Fastify. Pino provides structured logging with minimal overhead and excellent performance.

## Configuration

### Logger Setup

The main logger is configured in `src/index.ts` with the following features:

- **Log Level**: Configurable via `LOG_LEVEL` environment variable (default: `info`)
- **Development Mode**: Uses `pino-pretty` for human-readable colored output
- **Production Mode**: Outputs structured JSON logs for log aggregation systems
- **Custom Serializers**: Sanitizes request/response data to avoid logging sensitive information

### Log Levels

Pino supports the following log levels (in order of severity):

1. `trace` - Very detailed debugging information
2. `debug` - Debugging information
3. `info` - General informational messages
4. `warn` - Warning messages
5. `error` - Error messages
6. `fatal` - Fatal errors that cause application termination

Set the log level using the `LOG_LEVEL` environment variable:

```bash
LOG_LEVEL=debug npm run dev
```

## Logging Structure

### Centralized Logger Utility

The `src/utils/logger.ts` module provides a centralized way to create logger instances:

```typescript
import { createLogger } from '../utils/logger';

const logger = createLogger('ServiceName');
```

This ensures consistent configuration across all services.

### Service-Level Logging

Each service has its own named logger instance for better traceability:

- **AuthService**: Logs authentication operations (register, login)
- **ProfileService**: Logs profile CRUD operations
- **WorkoutService**: Logs workout CRUD operations
- **MealService**: Logs meal CRUD operations and suggestions
- **AnalyticsService**: Logs analytics data retrieval

## What Gets Logged

### Request/Response Logging

All HTTP requests and responses are automatically logged with:

- HTTP method
- URL path
- User agent
- Response status code
- Response time in milliseconds

### Authentication Events

- User registration attempts (success/failure)
- Login attempts (success/failure with reason)
- Invalid credentials warnings
- Token validation errors

### CRUD Operations

All Create, Read, Update, Delete operations are logged with:

- User ID performing the operation
- Resource ID being modified
- Operation type (create, update, delete)
- Success/failure status

### Error Logging

All errors are logged with:

- Error type and message
- Stack trace (for unexpected errors)
- Request context (URL, method, user ID)
- Error details for debugging

## Log Format

### Development Mode

In development, logs are formatted with `pino-pretty` for readability:

```
[14:23:45] INFO (AuthService): User registration attempt
    email: "user@example.com"
[14:23:45] INFO (AuthService): User registered successfully
    userId: "clx123abc"
    email: "user@example.com"
```

### Production Mode

In production, logs are output as structured JSON:

```json
{
  "level": 30,
  "time": 1699876425000,
  "name": "AuthService",
  "msg": "User registered successfully",
  "userId": "clx123abc",
  "email": "user@example.com"
}
```

## Best Practices

### What to Log

✅ **DO log:**
- Authentication events (login, logout, registration)
- CRUD operations on resources
- Important business logic decisions
- Errors and exceptions
- Performance metrics (response times)
- Security-related events

❌ **DON'T log:**
- Passwords or sensitive credentials
- Full request/response bodies (may contain PII)
- Credit card numbers or payment information
- Personal health information beyond necessary context

### Log Levels Usage

- **info**: Normal operations (user logged in, resource created)
- **warn**: Validation failures, authentication failures
- **error**: Unexpected errors, database errors, external service failures
- **debug**: Detailed information for debugging (filters, query parameters)

### Structured Logging

Always include relevant context in log messages:

```typescript
// Good
logger.info({ userId, workoutId, exerciseName }, 'Workout created successfully');

// Bad
logger.info('Workout created');
```

## Monitoring and Alerting

### Log Aggregation

In production, logs should be sent to a log aggregation service such as:

- **ELK Stack** (Elasticsearch, Logstash, Kibana)
- **Datadog**
- **New Relic**
- **CloudWatch** (AWS)
- **Stackdriver** (GCP)

### Metrics to Monitor

Key metrics to track from logs:

1. **Error Rate**: Number of errors per minute/hour
2. **Response Time**: Average and P95/P99 response times
3. **Authentication Failures**: Failed login attempts (potential security issue)
4. **API Usage**: Requests per endpoint
5. **Database Operations**: Query performance and failures

### Alerting Rules

Set up alerts for:

- Error rate exceeds threshold (e.g., > 5% of requests)
- Response time exceeds threshold (e.g., > 2 seconds)
- Multiple failed authentication attempts from same IP
- Database connection failures
- Service unavailability

## Graceful Shutdown

The application implements graceful shutdown handlers that:

1. Log shutdown signals (SIGINT, SIGTERM)
2. Close server connections gracefully
3. Flush remaining logs before exit

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `LOG_LEVEL` | Minimum log level to output | `info` |
| `NODE_ENV` | Environment mode (affects log format) | `development` |

## Examples

### Successful Operation

```typescript
logger.info({ userId, mealId, mealName }, 'Meal created successfully');
```

### Failed Operation

```typescript
logger.warn({ email }, 'Login failed: invalid password');
```

### Error with Context

```typescript
logger.error({ 
  err, 
  userId, 
  operation: 'updateProfile' 
}, 'Failed to update user profile');
```

### Debug Information

```typescript
logger.debug({ userId, filters }, 'Fetching workouts with filters');
```

## Testing Logs

To test logging in development:

```bash
# Start server with debug logging
LOG_LEVEL=debug npm run dev

# Make API requests and observe logs
curl http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

## Performance Considerations

Pino is designed for high performance:

- Asynchronous logging (non-blocking)
- Minimal overhead (~10x faster than alternatives)
- Efficient JSON serialization
- Child logger support for request-scoped logging

## Future Enhancements

Potential improvements to the logging system:

1. **Request ID Tracking**: Add unique request IDs for tracing requests across services
2. **User Context**: Automatically include user information in all logs
3. **Performance Profiling**: Add detailed timing for database queries and external API calls
4. **Log Sampling**: Sample high-volume logs in production to reduce costs
5. **Custom Metrics**: Export custom metrics to Prometheus or similar systems
