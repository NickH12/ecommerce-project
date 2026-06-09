const orderService = require('../services/orderService');
const { HTTP_STATUS, SUCCESS_MESSAGES } = require('../config/constants');

const orderController = {
  async createOrder(req, res, next) {
    try {
      const order = await orderService.createOrder(req.user.userId, req.body);

      res.status(HTTP_STATUS.CREATED).json({
        success: true,
        message: SUCCESS_MESSAGES.ORDER_CREATED,
        data: { order },
      });
    } catch (error) {
      next(error);
    }
  },

  async getUserOrders(req, res, next) {
    try {
      const orders = await orderService.getUserOrders(req.user.userId);

      res.status(HTTP_STATUS.OK).json({
        success: true,
        data: { orders },
      });
    } catch (error) {
      next(error);
    }
  },

  async getOrderById(req, res, next) {
    try {
      const order = await orderService.getOrderById(req.user.userId, req.params.id);

      res.status(HTTP_STATUS.OK).json({
        success: true,
        data: { order },
      });
    } catch (error) {
      next(error);
    }
  },
};

module.exports = orderController;
