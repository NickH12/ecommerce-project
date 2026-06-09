import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { productAPI } from '../api/productAPI';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

function ProductDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await productAPI.getProductById(id);
        setProduct(response.data.product);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load product');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    if (!user) {
      toast.info('Please log in to add items to your cart');
      navigate('/login');
      return;
    }

    setAdding(true);
    try {
      await addToCart(product.id, 1);
      toast.success('Added to cart');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add to cart');
    } finally {
      setAdding(false);
    }
  };

  if (loading) {
    return (
      <div className="container" style={{ padding: '2rem' }}>
        <p>Loading product...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container" style={{ padding: '2rem' }}>
        <p style={{ color: '#dc3545' }}>{error}</p>
        <Link to="/products">Back to Products</Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '2rem' }}>
      <Link to="/products" style={{ display: 'inline-block', marginBottom: '1.5rem' }}>
        &larr; Back to Products
      </Link>
      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
        <img
          src={product.imageUrl}
          alt={product.name}
          style={{ width: '100%', maxWidth: '400px', borderRadius: '8px', objectFit: 'cover' }}
        />
        <div style={{ flex: 1, minWidth: '250px' }}>
          <p style={{ color: '#666', margin: '0 0 0.5rem' }}>{product.category}</p>
          <h1 style={{ margin: '0 0 1rem' }}>{product.name}</h1>
          <p style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: '0 0 1rem' }}>
            ${product.price.toFixed(2)}
          </p>
          <p style={{ margin: '0 0 1rem', lineHeight: 1.6 }}>{product.description}</p>
          <p style={{ margin: '0 0 1rem' }}>
            {product.stock > 0 ? (
              <span style={{ color: '#28a745' }}>In stock ({product.stock} available)</span>
            ) : (
              <span style={{ color: '#dc3545' }}>Out of stock</span>
            )}
          </p>
          <button
            onClick={handleAddToCart}
            disabled={adding || product.stock === 0}
            style={{
              padding: '0.75rem 1.5rem',
              background: product.stock === 0 ? '#ccc' : '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: product.stock === 0 ? 'not-allowed' : 'pointer',
              fontSize: '1rem',
            }}
          >
            {product.stock === 0 ? 'Out of Stock' : adding ? 'Adding...' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetailPage;
