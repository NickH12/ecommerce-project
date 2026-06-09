const productRepository = require('../repositories/productRepository');
const { HTTP_STATUS, ERROR_MESSAGES } = require('../config/constants');

const formatProduct = (product) => ({
  id: product.id,
  name: product.name,
  description: product.description,
  price: parseFloat(product.price),
  imageUrl: product.image_url,
  category: product.category,
  stock: product.stock,
  createdAt: product.created_at,
  updatedAt: product.updated_at,
});

const createError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

const productService = {
  async getAllProducts() {
    const products = await productRepository.findAll();
    return products.map(formatProduct);
  },

  async getProductById(productId) {
    const product = await productRepository.findById(productId);
    if (!product) {
      throw createError(ERROR_MESSAGES.PRODUCT_NOT_FOUND, HTTP_STATUS.NOT_FOUND);
    }
    return formatProduct(product);
  },
};

module.exports = productService;
