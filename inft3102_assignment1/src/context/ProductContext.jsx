import React from 'react';
const ALL_CATEGORY = 'ALL';
const ProductContext = React.createContext(null);

function ProductProvider({ children, initialProducts = [] }) {
  // store the master product list sourced from server data (Contentful or fallback JSON)
  const [products, setProducts] = React.useState(() => initialProducts ?? []);
  // keep track of the active catalogue filters; starting with category
  const [category, setCategory] = React.useState(ALL_CATEGORY);

  React.useEffect(() => {
    setProducts(initialProducts ?? []);
  }, [initialProducts]);

  const categories = React.useMemo(() => {
    const unique = new Set();
    products.forEach((product) => {
      if (product?.category) unique.add(product.category);
    });
    return [ALL_CATEGORY, ...Array.from(unique).sort((a, b) => a.localeCompare(b))];
  }, [products]);

  React.useEffect(() => {
    if (!categories.includes(category)) {
      setCategory(ALL_CATEGORY);
    }
  }, [categories, category]);

  const filteredProducts = React.useMemo(() => {
    if (category === ALL_CATEGORY) return products;
    return products.filter((product) => product?.category === category);
  }, [products, category]);

  // memoize the payload so consumers only re-render when data they care about changes
  const value = React.useMemo(
    () => ({
      products,
      setProducts,
      category,
      setCategory,
      categories,
      filteredProducts,
      ALL_CATEGORY,
    }),
    [products, category, categories, filteredProducts],
  );

  return <ProductContext.Provider value={value}>{children}</ProductContext.Provider>;
}

function useProducts() {
  const context = React.useContext(ProductContext);
  if (!context) {
    // throwing here helps catch usage outside the provider during development
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
}

export { ProductProvider, useProducts };
