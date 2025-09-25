import React from 'react';
import './index.css';

// layout components
import Header from './ui/Header';
import NavBar from './ui/NavBar';
import Footer from './ui/Footer';

// page components
import Home from './pages/homepage';
import Products from './pages/product';

function App() {
  return (
    <div className="app">
      <Header title="Product Showcase" />
      <NavBar />
      <main>
        <Home />
        <Products />
      </main>
      <Footer />
    </div>
  );
}

export default App;
