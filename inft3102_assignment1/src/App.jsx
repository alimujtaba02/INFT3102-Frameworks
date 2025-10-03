import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Box, Flex } from '@chakra-ui/react';
import './index.css';

// lazily load layout + page level components to keep the initial bundle lean
const Header = lazy(() => import('./ui/Header'));
const Footer = lazy(() => import('./ui/Footer'));
const Home = lazy(() => import('./pages/homepage'));
const Products = lazy(() => import('./pages/product'));
const ProductDetail = lazy(() => import('./pages/ProductDetail'));

function FallbackShell({ height = '60vh' }) {
  return (
    <Flex align="center" justify="center" minH={height}>
      <Box as="span" fontSize="lg" color="earth.400">
        Loading...
      </Box>
    </Flex>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Flex direction="column" minH="100vh" bg="background">
        {/* keep the header visible once it streams in, fallback keeps layout stable */}
        <Suspense fallback={<FallbackShell height="160px" />}>
          <Header title="Pure Essence" />
        </Suspense>

        <Box as="main" flex="1">
          <Suspense fallback={<FallbackShell />}>
            <Routes>
              {/* Define routes for different pages */}
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Products />} />
              <Route path="/products/:page" element={<Products />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              {/* todo: make this a 404 */}
              <Route path="*" element={<Box p={8}><h1>Not Found</h1></Box>} />
            </Routes>
          </Suspense>
        </Box>

        <Suspense fallback={<FallbackShell height="140px" />}>
          <Footer />
        </Suspense>
      </Flex>
    </BrowserRouter>
  );
}

export default App;
