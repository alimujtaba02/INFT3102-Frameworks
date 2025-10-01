// importing dependencies
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import products from '../data/products.json';

// boilerplate product detail page
function ProductDetail() {
  // grabbing the product id from the URL
  const { id } = useParams();

  // finding the product by id from the products.json
  const product = products.find((p) => p.id === parseInt(id));

  // if product not found, show message (this will later become a 404)
  if (!product) {
    return (
      <section>
        <h1>Product Not Found</h1>
        <Link to="/products">← Back to Products</Link>
      </section>
    );
  }

  // displaying product details
  return (
    <section className="product-detail">
      <div className="detail-top">
        <img src={product.image} alt={product.name} className="detail-image" />
        <div className="detail-info">
          <h1>{product.name}</h1>
          <p className="price">${product.price.toFixed(2)}</p>
          <p className="long-description">
            {product.longDescription || product.description}
          </p>

          <p><strong>Category:</strong> {product.category || "General"}</p>
          <p><strong>Stock:</strong> {product.stock || "In Stock"}</p>

          {/* rendering specifications if present */}
          {product.specs && (
            <>
              <h3>Specifications</h3>
              <ul>
                {Object.entries(product.specs).map(([key, value]) => (
                  <li key={key}><strong>{key}:</strong> {value}</li>
                ))}
              </ul>
            </>
          )}

          <Link to="/products">← Back to Products</Link>
        </div>
      </div>
    </section>
  );
}

export default ProductDetail;
