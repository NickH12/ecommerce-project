const cartService = require('../services/cartService');
const { HTTP_STATUS, SUCCESS_MESSAGES } = require('../config/constants');

const cartController = {
  async getCart(req, res, next) {
    try {
      const cart = await cartService.getCart(req.user.userId);

      res.status(HTTP_STATUS.OK).json({
        success: true,
        data: cart,
      });
    } catch (error) {
      next(error);
    }
  },

  async addToCart(req, res, next) {
    try {
      const { productId, quantity = 1 } = req.body;
      const cart = await cartService.addToCart(req.user.userId, productId, quantity);

      res.status(HTTP_STATUS.CREATED).json({
        success: true,
        message: SUCCESS_MESSAGES.CART_UPDATED,
        data: cart,
      });
    } catch (error) {
      next(error);
    }
  },

  async updateCartItem(req, res, next) {
    try {
      const { quantity } = req.body;
      const cart = await cartService.updateCartItem(req.user.userId, req.params.id, quantity);

      res.status(HTTP_STATUS.OK).json({
        success: true,
        message: SUCCESS_MESSAGES.CART_UPDATED,
        data: cart,
      });
    } catch (error) {
      next(error);
    }
  },

  async removeFromCart(req, res, next) {
    try {
      const cart = await cartService.removeFromCart(req.user.userId, req.params.id);

      res.status(HTTP_STATUS.OK).json({
        success: true,
        message: SUCCESS_MESSAGES.CART_UPDATED,
        data: cart,
      });
    } catch (error) {
      next(error);
    }
  },

  async clearCart(req, res, next) {
    try {
      const cart = await cartService.clearCart(req.user.userId);

      res.status(HTTP_STATUS.OK).json({
        success: true,
        message: SUCCESS_MESSAGES.CART_UPDATED,
        data: cart,
      });
    } catch (error) {
      next(error);
    }
  },
};

module.exports = cartController;
