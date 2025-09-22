import bcrypt from 'bcryptjs';
import jwt, { SignOptions } from 'jsonwebtoken';
import { query } from '../config/database';
import { User, CreateUserRequest, LoginRequest, AuthResponse } from '../types';
import { createError } from '../middleware/errorHandler';

export class AuthService {
  private generateToken(user: Omit<User, 'password_hash'>): string {
    if (!process.env.JWT_SECRET) {
      throw createError('JWT secret not configured', 500);
    }

    return jwt.sign(
      {
        id: user.id,
        email: user.email,
        name: user.name,
      },
      process.env.JWT_SECRET as string,
      { expiresIn: '7d' }
    );
  }

  async register(userData: CreateUserRequest): Promise<AuthResponse> {
    // Check if user already exists
    const existingUser = await query('SELECT id FROM users WHERE email = $1', [
      userData.email,
    ]);

    if (existingUser.rows.length > 0) {
      throw createError('User with this email already exists', 409);
    }

    // Hash password
    const saltRounds = 10;
    const password_hash = await bcrypt.hash(userData.password, saltRounds);

    // Create user
    const result = await query(
      `INSERT INTO users (name, email, password_hash, profile_picture, date_of_birth, height_cm, weight_kg, fitness_level, goals)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING id, name, email, profile_picture, date_of_birth, height_cm, weight_kg, fitness_level, goals, created_at, updated_at`,
      [
        userData.name,
        userData.email,
        password_hash,
        userData.profile_picture || null,
        userData.date_of_birth || null,
        userData.height_cm || null,
        userData.weight_kg || null,
        userData.fitness_level || null,
        userData.goals || null,
      ]
    );

    const user = result.rows[0];
    const token = this.generateToken(user);

    return {
      success: true,
      token,
      user,
    };
  }

  async login(credentials: LoginRequest): Promise<AuthResponse> {
    // Find user by email
    const result = await query(
      `SELECT id, name, email, password_hash, profile_picture, date_of_birth, height_cm, weight_kg, fitness_level, goals, created_at, updated_at
       FROM users WHERE email = $1`,
      [credentials.email]
    );

    if (result.rows.length === 0) {
      throw createError('Invalid email or password', 401);
    }

    const userWithPassword = result.rows[0];

    // Verify password
    const isPasswordValid = await bcrypt.compare(
      credentials.password,
      userWithPassword.password_hash
    );

    if (!isPasswordValid) {
      throw createError('Invalid email or password', 401);
    }

    // Remove password hash from user object
    const { password_hash, ...user } = userWithPassword;
    const token = this.generateToken(user);

    return {
      success: true,
      token,
      user,
    };
  }

  async getUserById(
    userId: string
  ): Promise<Omit<User, 'password_hash'> | null> {
    const result = await query(
      `SELECT id, name, email, profile_picture, date_of_birth, height_cm, weight_kg, fitness_level, goals, created_at, updated_at
       FROM users WHERE id = $1`,
      [userId]
    );

    return result.rows.length > 0 ? result.rows[0] : null;
  }

  async updateUser(
    userId: string,
    updates: Partial<CreateUserRequest>
  ): Promise<Omit<User, 'password_hash'>> {
    const updateFields: string[] = [];
    const values: any[] = [];
    let paramCounter = 1;

    // Build dynamic update query
    Object.entries(updates).forEach(([key, value]) => {
      if (key !== 'password' && value !== undefined) {
        updateFields.push(`${key} = $${paramCounter}`);
        values.push(value);
        paramCounter++;
      }
    });

    // Handle password separately if provided
    if (updates.password) {
      const password_hash = await bcrypt.hash(updates.password, 10);
      updateFields.push(`password_hash = $${paramCounter}`);
      values.push(password_hash);
      paramCounter++;
    }

    if (updateFields.length === 0) {
      throw createError('No valid fields to update', 400);
    }

    values.push(userId); // Add userId as the last parameter

    const result = await query(
      `UPDATE users SET ${updateFields.join(', ')}, updated_at = CURRENT_TIMESTAMP
       WHERE id = $${paramCounter}
       RETURNING id, name, email, profile_picture, date_of_birth, height_cm, weight_kg, fitness_level, goals, created_at, updated_at`,
      values
    );

    if (result.rows.length === 0) {
      throw createError('User not found', 404);
    }

    return result.rows[0];
  }
}
