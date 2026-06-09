import React from 'react';
import { Link } from 'react-router-dom';

function ProductCard({ product }) {
  return (
    <Link
      to={`/products/${product.id}`}
      style={{
        display: 'block',
        border: '1px solid #ddd',
        borderRadius: '8px',
        overflow: 'hidden',
        textDecoration: 'none',
        color: 'inherit',
        background: '#fff',
      }}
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
  );
}

export default ProductCard;
