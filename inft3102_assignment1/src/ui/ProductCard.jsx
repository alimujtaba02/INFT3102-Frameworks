import React from 'react';
import { Link } from 'react-router-dom';  // importing Link to connect with React Router

// building card boilerplate
function ProductCard({ product }) {
  // Defining default values for worst case scenario
  const {
    id = '00000',
    name = 'Untitled Product',
    // NOTE TO SELF: put a placeholder in /public
    image = '/placeholder.png',       
    description = 'No description yet.',
    price = 0.00,
  } = product || {};

  // formatting the price... need to concat to string since it is money
  const displayPrice =
    typeof price === 'number' ? `$${price.toFixed(2)}` :
    typeof price === 'string' ? price :
    '—';

  // building the card structure
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img src={image} alt={name} className="product-image" />
      </div>
      <h2 className="product-name">{name}</h2>
      <p className="product-description">{description}</p>
      <p className="product-price">{displayPrice}</p>

      {/* replacing the placeholder button with a Link that routes to product detail page */}
      <Link to={`/product/${id}`} className="view-link">
        View Details
      </Link>
    </article>
  );
}

export default ProductCard;
