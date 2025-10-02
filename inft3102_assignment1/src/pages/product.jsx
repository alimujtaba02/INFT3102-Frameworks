import React from 'react';
import { Box, Container, Heading, SimpleGrid, Stack, Text } from '@chakra-ui/react';
import ProductCard from '../ui/ProductCard';
import products from '../data/products.json';

// Products page styled to reflect the mockup catalogue grid
function Products() {
  return (
    <Box as="section" py={{ base: 12, md: 16 }} bg="transparent">
      <Container maxW="6xl" px={{ base: 6, md: 8 }}>
        <Stack spacing={8}>
          <Stack spacing={3} align={{ base: 'center', md: 'flex-start' }} textAlign={{ base: 'center', md: 'left' }}>
            <Heading fontFamily="'Playfair Display', serif" fontSize={{ base: '3xl', md: '4xl' }} color="earth.500">
              Products
            </Heading>
            <Text maxW="2xl" color="earth.400">
              Explore our full collection of handcrafted soaps, candles, and self-care essentials designed to bring calm into your daily ritual.
            </Text>
          </Stack>

          <SimpleGrid columns={{ base: 1, md: 2 }} spacing={{ base: 8, md: 10 }}>
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </SimpleGrid>
        </Stack>
      </Container>
    </Box>
  );
}
//todo: add pagination if there are more than 10 products
//todo: quality of life: show 2 products per row on computer, 1 per row on mobile
export default Products;
