// importin
import React from 'react';
import products from '../data/products.json';

//boilerplate product detail page
function ProductDetail() {
  const { id } = useParams();
  //finding the product by id from the products.json
  const product = products.find(p => p.id === parseInt(id));

  //if product not found, show message (this will later become a 404)
  if (!product) {
    return (
      <section>
        <h1>Product Not Found</h1>
        <Link to="/products">← Back to Products</Link>
      </section>
    );
  }

  //displaying product details
  return (
    <section className="product-detail">
      <div className="detail-top">
        <img src={product.image} alt={product.name} className="detail-image" />
        <div className="detail-info">
          <h1>{product.name}</h1>
          <p className="price">${product.price.toFixed(2)}</p>
          <p className="long-description">{product.longDescription}</p>

          <p><strong>Category:</strong> {product.category}</p>
          <p><strong>Stock:</strong> {product.stock}</p>

          <h3>Specifications</h3>
          <ul>
            {product.specs && Object.entries(product.specs).map(([key, value]) => (
              <li key={key}><strong>{key}:</strong> {value}</li>
            ))}
          </ul>

          <Link to="/products">← Back to Products</Link>
        </div>
      </div>
    </section>
  );
}

export default ProductDetail;
