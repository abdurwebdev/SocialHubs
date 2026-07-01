import pino from 'pino';

const isDevelopment = process.env.NODE_ENV !== 'production';

export const logger = pino({
  // Dynamically set log level based on environment variable
  level: process.env.LOG_LEVEL || (isDevelopment ? 'debug' : 'info'),
  
  // Use pino-pretty formatting only when developing locally
  transport: isDevelopment
    ? {
        target: 'pino-pretty',
        options: {
          colorize: true,
          ignore: 'pid,hostname',
          translateTime: 'SYS:standard',
        },
      }
    : undefined,
});