import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { orderAPI } from '../api/orderAPI';

function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expandedId, setExpandedId] = useState(null);
  const [orderDetails, setOrderDetails] = useState({});
  const [loadingDetail, setLoadingDetail] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await orderAPI.getUserOrders();
        setOrders(response.data.orders);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load orders');
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const handleToggleDetails = async (orderId) => {
    if (expandedId === orderId) {
      setExpandedId(null);
      return;
    }

    setExpandedId(orderId);

    if (orderDetails[orderId]) return;

    setLoadingDetail(orderId);
    try {
      const response = await orderAPI.getOrderById(orderId);
      setOrderDetails((prev) => ({ ...prev, [orderId]: response.data.order }));
    } catch {
      setOrderDetails((prev) => ({ ...prev, [orderId]: null }));
    } finally {
      setLoadingDetail(null);
    }
  };

  const formatDate = (dateString) =>
    new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

  if (loading) {
    return (
      <div className="container" style={{ padding: '2rem' }}>
        <p>Loading orders...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container" style={{ padding: '2rem' }}>
        <p style={{ color: '#dc3545' }}>{error}</p>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '2rem' }}>
      <h1>My Orders</h1>

      {orders.length === 0 ? (
        <div style={{ marginTop: '1.5rem' }}>
          <p>You have no orders yet.</p>
          <Link to="/products">Browse Products</Link>
        </div>
      ) : (
        <div style={{ marginTop: '1.5rem' }}>
          {orders.map((order) => (
            <div
              key={order.id}
              style={{
                border: '1px solid #ddd',
                borderRadius: '8px',
                padding: '1rem',
                marginBottom: '1rem',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '1rem',
                }}
              >
                <div>
                  <p style={{ margin: '0 0 0.25rem', fontWeight: 'bold' }}>
                    Order #{order.id}
                  </p>
                  <p style={{ margin: '0 0 0.25rem', color: '#666' }}>
                    {formatDate(order.createdAt)}
                  </p>
                  <p style={{ margin: 0, color: '#666' }}>
                    {order.itemCount} item{order.itemCount !== 1 ? 's' : ''} ·{' '}
                    <span
                      style={{
                        textTransform: 'capitalize',
                        color: order.status === 'pending' ? '#ffc107' : '#28a745',
                      }}
                    >
                      {order.status}
                    </span>
                  </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ margin: '0 0 0.5rem', fontWeight: 'bold', fontSize: '1.1rem' }}>
                    ${order.totalAmount.toFixed(2)}
                  </p>
                  <button
                    onClick={() => handleToggleDetails(order.id)}
                    style={{
                      background: '#007bff',
                      color: 'white',
                      border: 'none',
                      padding: '0.5rem 1rem',
                      borderRadius: '4px',
                      cursor: 'pointer',
                    }}
                  >
                    {expandedId === order.id ? 'Hide Details' : 'View Details'}
                  </button>
                </div>
              </div>

              {expandedId === order.id && (
                <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid #eee' }}>
                  {loadingDetail === order.id ? (
                    <p>Loading details...</p>
                  ) : orderDetails[order.id] ? (
                    <>
                      <p style={{ margin: '0 0 1rem' }}>
                        <strong>Shipping:</strong> {orderDetails[order.id].shippingAddress}
                      </p>
                      {orderDetails[order.id].items.map((item) => (
                        <div
                          key={item.id}
                          style={{
                            display: 'flex',
                            gap: '1rem',
                            alignItems: 'center',
                            padding: '0.5rem 0',
                            borderBottom: '1px solid #eee',
                          }}
                        >
                          <img
                            src={item.imageUrl}
                            alt={item.name}
                            style={{
                              width: '50px',
                              height: '50px',
                              objectFit: 'cover',
                              borderRadius: '4px',
                            }}
                          />
                          <div style={{ flex: 1 }}>
                            <p style={{ margin: 0, fontWeight: 'bold' }}>{item.name}</p>
                            <p style={{ margin: 0, color: '#666' }}>
                              ${item.price.toFixed(2)} x {item.quantity}
                            </p>
                          </div>
                          <p style={{ margin: 0, fontWeight: 'bold' }}>
                            ${item.subtotal.toFixed(2)}
                          </p>
                        </div>
                      ))}
                    </>
                  ) : (
                    <p style={{ color: '#dc3545' }}>Failed to load order details</p>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default OrdersPage;
