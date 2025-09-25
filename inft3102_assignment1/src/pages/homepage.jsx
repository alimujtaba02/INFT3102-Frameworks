//boilerplate homepage for now
import React from 'react';

function Homepage() {
  return (
    <div className="homepage">
      <section className="hero-section">
        <h1>Welcome to Our Shop</h1>
        <p>Discover our amazing products</p>
      </section>
      <section className="featured-products">
        <h2>Featured Products</h2>
        {/* Featured Product listings will go here */}
      </section>
    </div>
  );
}

export default Homepage;
