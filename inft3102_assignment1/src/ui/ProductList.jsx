import React from 'react';
import { Box, SimpleGrid, Stack, Text } from '@chakra-ui/react';
import PaginationControls from './Pagination.jsx';
import ProductCard from './ProductCard.jsx';

function ProductList({ products = [], page = 1, pageSize = 10, totalCount = 0, onPageChange }) {
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const safePage = Math.min(Math.max(page, 1), totalPages);
  const hasProducts = products.length > 0;

  return (
    <Stack spacing={6}>
      {hasProducts ? (
        <SimpleGrid columns={{ base: 1, md: 2 }} spacing={{ base: 8, md: 10 }}>
          {products.map((product) => (
            <ProductCard key={product.id ?? product.name} product={product} />
          ))}
        </SimpleGrid>
      ) : (
        <Box
          textAlign="center"
          py={10}
          borderRadius="lg"
          border="1px solid"
          borderColor="cream.300"
          bg="cream.100"
        >
          <Text color="earth.400">No products available.</Text>
        </Box>
      )}

      {totalPages > 1 && (
        <PaginationControls
          page={safePage}
          pageSize={pageSize}
          totalCount={totalCount}
          onChange={onPageChange}
        />
      )}
    </Stack>
  );
}

export default ProductList;
