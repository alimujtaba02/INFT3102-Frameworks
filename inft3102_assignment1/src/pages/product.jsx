import React, { useMemo } from 'react';
import { Box, Container, Heading, SimpleGrid, Stack, Text, useBreakpointValue } from '@chakra-ui/react';
import { useNavigate, useParams } from 'react-router-dom';
import ProductCard from '../ui/ProductCard';
import products from '../data/products.json';
import Pagination from '../ui/Pagination';

// Products page styled to reflect the mockup catalogue grid
function Products() {
  const navigate = useNavigate();
  const { page: pageParam } = useParams();
  // using breakpoints so mobile and desktop paginate differently
  const pageSize = useBreakpointValue({ base: 5, md: 10 }) ?? 10;

  const totalItems = products.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));

  // convert the route param into a usable page number
  const parsedPage = useMemo(() => {
    const numeric = parseInt(pageParam ?? '1', 10);
    if (Number.isNaN(numeric)) return 1;
    return numeric;
  }, [pageParam]);

  const safePage = useMemo(() => {
    if (parsedPage < 1) return 1;
    if (parsedPage > totalPages) return totalPages;
    return parsedPage;
  }, [parsedPage, totalPages]);

  const startIndex = (safePage - 1) * pageSize;
  const visibleProducts = products.slice(startIndex, startIndex + pageSize);

  // keep the URL in sync if someone navigates past bounds
  React.useEffect(() => {
    if (parsedPage !== safePage) {
      const targetPath = safePage === 1 ? '/products' : `/products/${safePage}`;
      navigate(targetPath, { replace: true });
    }
  }, [parsedPage, safePage, navigate]);

  // handle pagination clicks and push the appropriate route
  const handlePageChange = (nextPage) => {
    const clamped = Math.min(Math.max(nextPage, 1), totalPages);
    const targetPath = clamped === 1 ? '/products' : `/products/${clamped}`;
    navigate(targetPath);
  };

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
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </SimpleGrid>

          {totalPages > 1 && (
            <Pagination
              page={safePage}
              pageSize={pageSize}
              totalCount={totalItems}
              onChange={handlePageChange}
            />
          )}
        </Stack>
      </Container>
    </Box>
  );
}
export default Products;
