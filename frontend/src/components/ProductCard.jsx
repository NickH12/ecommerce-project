import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

function ProductCard({ product }) {
  const { user } = useAuth();
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [adding, setAdding] = useState(false);

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!user) {
      toast.info('Please log in to add items to your cart');
      navigate('/login');
      return;
    }

    setAdding(true);
    try {
      await addToCart(product.id, 1);
      toast.success('Added to cart');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add to cart');
    } finally {
      setAdding(false);
    }
  };

  return (
    <div
      style={{
        border: '1px solid #ddd',
        borderRadius: '8px',
        overflow: 'hidden',
        background: '#fff',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Link
        to={`/products/${product.id}`}
        style={{ textDecoration: 'none', color: 'inherit', flex: 1 }}
      >
        <img
          src={product.imageUrl}
          alt={product.name}
          style={{ width: '100%', height: '200px', objectFit: 'cover' }}
        />
        <div style={{ padding: '1rem' }}>
          <p style={{ margin: '0 0 0.5rem', color: '#666', fontSize: '0.875rem' }}>
            {product.category}
          </p>
          <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.1rem' }}>{product.name}</h3>
          <p style={{ margin: 0, fontWeight: 'bold', fontSize: '1.25rem' }}>
            ${product.price.toFixed(2)}
          </p>
        </div>
      </Link>
      <div style={{ padding: '0 1rem 1rem' }}>
        <button
          onClick={handleAddToCart}
          disabled={adding || product.stock === 0}
          style={{
            width: '100%',
            padding: '0.5rem',
            background: product.stock === 0 ? '#ccc' : '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: product.stock === 0 ? 'not-allowed' : 'pointer',
          }}
        >
          {product.stock === 0 ? 'Out of Stock' : adding ? 'Adding...' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
