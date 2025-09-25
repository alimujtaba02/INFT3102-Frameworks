import React from 'react';
import ProductCard from '../ui/ProductCard';
import products from '../data/products.json'; 

//more boilerplate, just making sure products show up
function Products() {
  return (
    <section id="Products">
      <h1>Products</h1>
      <div className="product-list" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 12 }}>
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}

export default Products;
