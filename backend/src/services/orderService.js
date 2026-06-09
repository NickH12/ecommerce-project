const orderRepository = require('../repositories/orderRepository');
const cartRepository = require('../repositories/cartRepository');
const { HTTP_STATUS, ERROR_MESSAGES } = require('../config/constants');

const formatOrderItem = (item) => ({
  id: item.id,
  productId: item.product_id,
  name: item.name,
  price: parseFloat(item.price),
  quantity: item.quantity,
  imageUrl: item.image_url,
  subtotal: parseFloat(item.price) * item.quantity,
});

const formatOrder = (order, items = []) => ({
  id: order.id,
  totalAmount: parseFloat(order.total_amount),
  status: order.status,
  shippingAddress: order.shipping_address,
  createdAt: order.created_at,
  updatedAt: order.updated_at,
  itemCount: order.item_count !== undefined ? Number(order.item_count) : items.length,
  items: items.map(formatOrderItem),
});

const createError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

const orderService = {
  async createOrder(userId, { shippingAddress }) {
    if (!shippingAddress || !shippingAddress.trim()) {
      throw createError('Shipping address is required', HTTP_STATUS.BAD_REQUEST);
    }

    const cartItems = await cartRepository.findCartByUserId(userId);
    if (cartItems.length === 0) {
      throw createError('Cart is empty', HTTP_STATUS.BAD_REQUEST);
    }

    const orderId = await orderRepository.createOrderFromCart(
      userId,
      shippingAddress.trim(),
      cartItems
    );

    const order = await orderRepository.findOrderById(orderId);
    const items = await orderRepository.findOrderItemsByOrderId(orderId);

    return formatOrder(order, items);
  },

  async getUserOrders(userId) {
    const orders = await orderRepository.findOrdersByUserId(userId);
    return orders.map((order) => formatOrder(order));
  },

  async getOrderById(userId, orderId) {
    const order = await orderRepository.findOrderById(orderId);
    if (!order || order.user_id !== userId) {
      throw createError(ERROR_MESSAGES.ORDER_NOT_FOUND, HTTP_STATUS.NOT_FOUND);
    }

    const items = await orderRepository.findOrderItemsByOrderId(orderId);
    return formatOrder(order, items);
  },
};

module.exports = orderService;
