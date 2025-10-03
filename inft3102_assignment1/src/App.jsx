import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Box, Flex } from '@chakra-ui/react';
import './index.css';

// layout components
import Header from './ui/Header';
import Footer from './ui/Footer';

// page components
import Home from './pages/homepage';
import Products from './pages/product';
import ProductDetail from './pages/ProductDetail';

function App() {
  return (
    <BrowserRouter>
      <Flex direction="column" minH="100vh" bg="background">
        {/*Removed the navbar render- including it in the header */}
        <Header title="Pure Essence" />

        <Box as="main" flex="1">
          <Routes>
            {/* Define routes for different pages */}
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:page" element={<Products />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            {/* todo: make this a 404 */}
            <Route path="*" element={<Box p={8}><h1>Not Found</h1></Box>} />
          </Routes>
        </Box>

        <Footer />
      </Flex>
    </BrowserRouter>
  );
}

export default App;

