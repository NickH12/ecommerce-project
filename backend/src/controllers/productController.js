const productService = require('../services/productService');
const { HTTP_STATUS } = require('../config/constants');

const productController = {
  async getAllProducts(req, res, next) {
    try {
      // Implementation will be added later
      res.status(HTTP_STATUS.OK).json({
        success: true,
        message: 'Get all products endpoint - to be implemented',
      });
    } catch (error) {
      next(error);
    }
  },

  async getProductById(req, res, next) {
    try {
      // Implementation will be added later
      res.status(HTTP_STATUS.OK).json({
        success: true,
        message: 'Get product by ID endpoint - to be implemented',
      });
    } catch (error) {
      next(error);
    }
  },
};

module.exports = productController;
