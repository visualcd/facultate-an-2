import pino from 'pino';

/**
 * Create a logger instance with consistent configuration
 * @param name - The name of the logger (usually the service or module name)
 * @returns Configured Pino logger instance
 */
export function createLogger(name: string) {
  return pino({
    name,
    level: process.env.LOG_LEVEL || 'info',
    transport: process.env.NODE_ENV === 'development' ? {
      target: 'pino-pretty',
      options: {
        translateTime: 'HH:MM:ss Z',
        ignore: 'pid,hostname',
        colorize: true,
      },
    } : undefined,
  });
}

/**
 * Default application logger
 */
export const logger = createLogger('App');
