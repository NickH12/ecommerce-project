const cartRepository = require('../repositories/cartRepository');
const productRepository = require('../repositories/productRepository');
const { HTTP_STATUS, ERROR_MESSAGES } = require('../config/constants');

const formatCartItem = (item) => ({
  id: item.id,
  productId: item.product_id,
  name: item.name,
  price: parseFloat(item.price),
  imageUrl: item.image_url,
  category: item.category,
  stock: item.stock,
  quantity: item.quantity,
  subtotal: parseFloat(item.price) * item.quantity,
});

const calculateTotal = (items) =>
  items.reduce((sum, item) => sum + item.price * item.quantity, 0);

const createError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

const buildCartResponse = async (userId) => {
  const rows = await cartRepository.findCartByUserId(userId);
  const items = rows.map(formatCartItem);
  return { items, total: calculateTotal(items) };
};

const cartService = {
  async getCart(userId) {
    return buildCartResponse(userId);
  },

  async addToCart(userId, productId, quantity) {
    if (!productId || !quantity || quantity < 1) {
      throw createError('Valid product ID and quantity are required', HTTP_STATUS.BAD_REQUEST);
    }

    const product = await productRepository.findById(productId);
    if (!product) {
      throw createError(ERROR_MESSAGES.PRODUCT_NOT_FOUND, HTTP_STATUS.NOT_FOUND);
    }

    if (quantity > product.stock) {
      throw createError('Insufficient stock', HTTP_STATUS.BAD_REQUEST);
    }

    const existingCart = await cartRepository.findCartByUserId(userId);
    const existingItem = existingCart.find((item) => item.product_id === Number(productId));
    const newQuantity = existingItem ? existingItem.quantity + quantity : quantity;

    if (newQuantity > product.stock) {
      throw createError('Insufficient stock', HTTP_STATUS.BAD_REQUEST);
    }

    await cartRepository.addItem(userId, productId, quantity);
    return buildCartResponse(userId);
  },

  async updateCartItem(userId, cartItemId, quantity) {
    if (!quantity || quantity < 1) {
      throw createError('Quantity must be at least 1', HTTP_STATUS.BAD_REQUEST);
    }

    const cartItem = await cartRepository.findCartItemById(cartItemId);
    if (!cartItem || cartItem.user_id !== userId) {
      throw createError(ERROR_MESSAGES.CART_ITEM_NOT_FOUND, HTTP_STATUS.NOT_FOUND);
    }

    if (quantity > cartItem.stock) {
      throw createError('Insufficient stock', HTTP_STATUS.BAD_REQUEST);
    }

    await cartRepository.updateItem(cartItemId, quantity);
    return buildCartResponse(userId);
  },

  async removeFromCart(userId, cartItemId) {
    const cartItem = await cartRepository.findCartItemById(cartItemId);
    if (!cartItem || cartItem.user_id !== userId) {
      throw createError(ERROR_MESSAGES.CART_ITEM_NOT_FOUND, HTTP_STATUS.NOT_FOUND);
    }

    await cartRepository.removeItem(cartItemId);
    return buildCartResponse(userId);
  },

  async clearCart(userId) {
    await cartRepository.clearCart(userId);
    return { items: [], total: 0 };
  },
};

module.exports = cartService;
