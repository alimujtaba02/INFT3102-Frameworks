import React from 'react';
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import './index.css';

// layout components
import Header from './ui/Header';
import NavBar from './ui/NavBar';
import Footer from './ui/Footer';

// page components
import Home from './pages/homepage';
import Products from './pages/product';
import ProductDetail from './pages/ProductDetail';

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css';

// layout
import Header from './ui/Header';
import NavBar from './ui/NavBar';
import Footer from './ui/Footer';

// pages
import Home from './pages/homepage';
import Products from './pages/product';
import ProductDetail from './pages/ProductDetail'; // make sure this file exists

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        {/* The header and Navbar must always show, so add them here*/}
        <Header title="Product Showcase" />
        <NavBar />

        <main>
          
          <Routes>
            {/* Define routes for different pages */}
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            {/* Optional 404 */}
            <Route path="*" element={<div><h1>Not Found</h1></div>} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;



