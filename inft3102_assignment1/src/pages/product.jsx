import React from 'react';

function Products() {
  // dummy placeholders (not using JSON yet)
  const items = [
    { id: 1, name: 'Sample Product A', price: '$19.99' },
    { id: 2, name: 'Sample Product B', price: '$29.99' },
  ];

  return (
    <section id="Products">
      <h1>Products</h1>
      <div>
        {items.map(p => (
          <div key={p.id} style={{ border: '1px solid #ddd', padding: '8px', marginBottom: '8px' }}>
            <h3>{p.name}</h3>
            <p>{p.price}</p>
            
            {/* later this becomes a <Link to={`/product/${p.id}`}> */}
            <button onClick={() => console.log('Would navigate to product', p.id)}>
              View
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Products;

