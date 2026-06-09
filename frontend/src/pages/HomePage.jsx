import React from 'react';
import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <div className="container" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Welcome to E-Commerce Store</h1>
      <p style={{ fontSize: '1.2rem', color: '#666', marginBottom: '2rem' }}>
        Discover amazing products at great prices
      </p>
      <Link to="/products" className="btn btn-primary" style={{ fontSize: '1.2rem', padding: '1rem 2rem' }}>
        Shop Now
      </Link>
    </div>
  );
}

export default HomePage;
