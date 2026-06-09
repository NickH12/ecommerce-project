const authService = require('../services/authService');
const { HTTP_STATUS, SUCCESS_MESSAGES } = require('../config/constants');

const authController = {
  async register(req, res, next) {
    try {
      const { email, password, firstName, lastName } = req.body;
      const { user, token } = await authService.register({
        email,
        password,
        firstName,
        lastName,
      });

      res.status(HTTP_STATUS.CREATED).json({
        success: true,
        message: SUCCESS_MESSAGES.USER_CREATED,
        data: { user, token },
      });
    } catch (error) {
      next(error);
    }
  },

  async login(req, res, next) {
    try {
      const { email, password } = req.body;
      const { user, token } = await authService.login(email, password);

      res.status(HTTP_STATUS.OK).json({
        success: true,
        message: SUCCESS_MESSAGES.LOGIN_SUCCESS,
        data: { user, token },
      });
    } catch (error) {
      next(error);
    }
  },

  async getProfile(req, res, next) {
    try {
      const user = await authService.getUserById(req.user.userId);

      res.status(HTTP_STATUS.OK).json({
        success: true,
        data: { user },
      });
    } catch (error) {
      next(error);
    }
  },
};

module.exports = authController;
