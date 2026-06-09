const productService = require('../services/productService');
const { HTTP_STATUS } = require('../config/constants');

const productController = {
  async getAllProducts(req, res, next) {
    try {
      const products = await productService.getAllProducts();

      res.status(HTTP_STATUS.OK).json({
        success: true,
        data: { products },
      });
    } catch (error) {
      next(error);
    }
  },

  async getProductById(req, res, next) {
    try {
      const product = await productService.getProductById(req.params.id);

      res.status(HTTP_STATUS.OK).json({
        success: true,
        data: { product },
      });
    } catch (error) {
      next(error);
    }
  },
};

module.exports = productController;
