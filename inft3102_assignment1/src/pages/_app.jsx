import '../styles/globals.css';
import { Box, Flex, ChakraProvider } from '@chakra-ui/react';
import Footer from '../ui/Footer';
import Header from '../ui/Header';
import { ProductProvider } from '../context/ProductContext.jsx';
import AuthProvider from '../context/AuthContext.jsx';
import system from '../theme';

function App({ Component, pageProps }) {
  const initialProducts = pageProps.initialProducts ?? [];

  return (
    <ChakraProvider value={system}>
      <ProductProvider initialProducts={initialProducts}>
        <AuthProvider>
          <Flex direction="column" minH="100vh" bg="background">
            <Header title="Pure Essence" />
            <Box as="main" flex="1">
              <Component {...pageProps} />
            </Box>
            <Footer />
          </Flex>
        </AuthProvider>
      </ProductProvider>
    </ChakraProvider>
  );
}

export default App;
