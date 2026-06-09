const authRepository = require('../repositories/authRepository');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { HTTP_STATUS, ERROR_MESSAGES } = require('../config/constants');

const formatUser = (user) => ({
  id: user.id,
  email: user.email,
  firstName: user.first_name,
  lastName: user.last_name,
  createdAt: user.created_at,
});

const createError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

const authService = {
  async register({ email, password, firstName, lastName }) {
    if (!email || !password || !firstName || !lastName) {
      throw createError('All fields are required', HTTP_STATUS.BAD_REQUEST);
    }

    const existingUser = await authRepository.findUserByEmail(email);
    if (existingUser) {
      throw createError(ERROR_MESSAGES.USER_EXISTS, HTTP_STATUS.CONFLICT);
    }

    const hashedPassword = await this.hashPassword(password);
    const userId = await authRepository.createUser({
      email,
      password: hashedPassword,
      firstName,
      lastName,
    });

    const user = formatUser(await authRepository.findUserById(userId));
    const token = this.generateToken({ userId: user.id, email: user.email });

    return { user, token };
  },

  async login(email, password) {
    if (!email || !password) {
      throw createError('Email and password are required', HTTP_STATUS.BAD_REQUEST);
    }

    const user = await authRepository.findUserByEmail(email);
    if (!user) {
      throw createError(ERROR_MESSAGES.INVALID_CREDENTIALS, HTTP_STATUS.UNAUTHORIZED);
    }

    const isValid = await this.comparePassword(password, user.password);
    if (!isValid) {
      throw createError(ERROR_MESSAGES.INVALID_CREDENTIALS, HTTP_STATUS.UNAUTHORIZED);
    }

    const safeUser = formatUser(user);
    const token = this.generateToken({ userId: safeUser.id, email: safeUser.email });

    return { user: safeUser, token };
  },

  async getUserById(userId) {
    const user = await authRepository.findUserById(userId);
    if (!user) {
      throw createError(ERROR_MESSAGES.USER_NOT_FOUND, HTTP_STATUS.NOT_FOUND);
    }
    return formatUser(user);
  },

  generateToken(payload) {
    return jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || '7d',
    });
  },

  async hashPassword(password) {
    return bcrypt.hash(password, 10);
  },

  async comparePassword(password, hashedPassword) {
    return bcrypt.compare(password, hashedPassword);
  },
};

module.exports = authService;
