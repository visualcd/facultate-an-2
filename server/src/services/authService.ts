import bcrypt from 'bcrypt';
import prisma from '../utils/prisma';
import { AuthenticationError, ValidationError } from '../types/errors';
import { User, AuthResponse } from '../types';
import { createLogger } from '../utils/logger';
import { isValidEmail, isValidPassword } from '../middleware/sanitization';

const SALT_ROUNDS = 10;

// Create logger instance for auth service
const logger = createLogger('AuthService');

export class AuthService {
  /**
   * Register a new user
   */
  async register(email: string, password: string): Promise<Omit<User, 'password'>> {
    logger.info({ email }, 'User registration attempt');

    // Validate input
    if (!email || !password) {
      logger.warn({ email }, 'Registration failed: missing credentials');
      throw new ValidationError('Email and password are required');
    }

    // Validate email format
    if (!isValidEmail(email)) {
      logger.warn({ email }, 'Registration failed: invalid email format');
      throw new ValidationError('Invalid email format');
    }

    // Validate password strength (minimum 8 characters, at least one letter and one number)
    if (!isValidPassword(password)) {
      logger.warn({ email }, 'Registration failed: weak password');
      throw new ValidationError('Password must be at least 8 characters long and contain at least one letter and one number');
    }

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      logger.warn({ email }, 'Registration failed: user already exists');
      throw new ValidationError('User with this email already exists');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    // Create user
    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
      },
      select: {
        id: true,
        email: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    logger.info({ userId: user.id, email: user.email }, 'User registered successfully');

    return user;
  }

  /**
   * Login user
   */
  async login(email: string, password: string): Promise<Omit<User, 'password'>> {
    logger.info({ email }, 'User login attempt');

    // Validate input
    if (!email || !password) {
      logger.warn({ email }, 'Login failed: missing credentials');
      throw new ValidationError('Email and password are required');
    }

    // Find user
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      logger.warn({ email }, 'Login failed: user not found');
      throw new AuthenticationError('Invalid email or password');
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      logger.warn({ email, userId: user.id }, 'Login failed: invalid password');
      throw new AuthenticationError('Invalid email or password');
    }

    logger.info({ userId: user.id, email: user.email }, 'User logged in successfully');

    // Return user without password
    return {
      id: user.id,
      email: user.email,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }

  /**
   * Get user by ID
   */
  async getUserById(userId: string): Promise<Omit<User, 'password'> | null> {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return user;
  }

  /**
   * Verify password hash
   */
  async verifyPassword(plainPassword: string, hashedPassword: string): Promise<boolean> {
    return bcrypt.compare(plainPassword, hashedPassword);
  }
}

export const authService = new AuthService();
