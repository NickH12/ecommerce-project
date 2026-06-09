import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useCart } from '../context/CartContext';

function CartPage() {
  const { cart, loading, updateCartItem, removeFromCart, clearCart, getCartTotal } = useCart();
  const [updatingId, setUpdatingId] = useState(null);

  const handleQuantityChange = async (itemId, quantity) => {
    const parsed = parseInt(quantity, 10);
    if (!parsed || parsed < 1) return;

    setUpdatingId(itemId);
    try {
      await updateCartItem(itemId, parsed);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update quantity');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleRemove = async (itemId) => {
    try {
      await removeFromCart(itemId);
      toast.success('Item removed from cart');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to remove item');
    }
  };

  const handleClearCart = async () => {
    try {
      await clearCart();
      toast.success('Cart cleared');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to clear cart');
    }
  };

  if (loading) {
    return (
      <div className="container" style={{ padding: '2rem' }}>
        <p>Loading cart...</p>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '2rem' }}>
      <h1>Shopping Cart</h1>

      {cart.length === 0 ? (
        <div>
          <p>Your cart is empty.</p>
          <Link to="/products">Browse Products</Link>
        </div>
      ) : (
        <>
          <div style={{ marginTop: '1.5rem' }}>
            {cart.map((item) => (
              <div
                key={item.id}
                style={{
                  display: 'flex',
                  gap: '1rem',
                  alignItems: 'center',
                  padding: '1rem 0',
                  borderBottom: '1px solid #ddd',
                  flexWrap: 'wrap',
                }}
              >
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '4px' }}
                />
                <div style={{ flex: 1, minWidth: '200px' }}>
                  <Link to={`/products/${item.productId}`} style={{ fontWeight: 'bold' }}>
                    {item.name}
                  </Link>
                  <p style={{ margin: '0.25rem 0', color: '#666' }}>
                    ${item.price.toFixed(2)} each
                  </p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <label htmlFor={`qty-${item.id}`}>Qty:</label>
                  <input
                    id={`qty-${item.id}`}
                    type="number"
                    min="1"
                    max={item.stock}
                    value={item.quantity}
                    disabled={updatingId === item.id}
                    onChange={(e) => handleQuantityChange(item.id, e.target.value)}
                    style={{ width: '60px', padding: '0.25rem' }}
                  />
                </div>
                <p style={{ margin: 0, fontWeight: 'bold', minWidth: '80px' }}>
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
                <button
                  onClick={() => handleRemove(item.id)}
                  style={{
                    background: '#dc3545',
                    color: 'white',
                    border: 'none',
                    padding: '0.5rem 1rem',
                    borderRadius: '4px',
                    cursor: 'pointer',
                  }}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '2rem', textAlign: 'right' }}>
            <p style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>
              Total: ${getCartTotal().toFixed(2)}
            </p>
            <div style={{ marginTop: '1rem', display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
              <button
                onClick={handleClearCart}
                style={{
                  background: '#6c757d',
                  color: 'white',
                  border: 'none',
                  padding: '0.5rem 1rem',
                  borderRadius: '4px',
                  cursor: 'pointer',
                }}
              >
                Clear Cart
              </button>
              <Link
                to="/checkout"
                style={{
                  background: '#28a745',
                  color: 'white',
                  border: 'none',
                  padding: '0.5rem 1rem',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  textDecoration: 'none',
                  display: 'inline-block',
                }}
              >
                Proceed to Checkout
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default CartPage;
