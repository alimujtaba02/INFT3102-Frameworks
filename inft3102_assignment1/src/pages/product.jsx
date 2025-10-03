import React, { useMemo } from 'react';
import { Box, Container, Heading, Stack, Text, useBreakpointValue } from '@chakra-ui/react';
import { useNavigate, useParams } from 'react-router-dom';
import ProductList from '../ui/ProductList';
import { useProducts } from '../context/ProductContext.jsx';

// Products page styled to reflect the mockup catalogue grid
function Products() {
  const navigate = useNavigate();
  const { page: pageParam } = useParams();
  const pageSize = useBreakpointValue({ base: 5, md: 10 }) ?? 10;
  const { products } = useProducts();

  // total counts come from context so the numbers stay in sync with global filters
  const totalItems = products.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));

  const parsedPage = useMemo(() => {
    const numeric = parseInt(pageParam ?? '1', 10);
    if (Number.isNaN(numeric)) return 1;
    return numeric;
  }, [pageParam]);

  // clamp any out-of-range values (e.g. manual URL edits) to the available page span
  const safePage = useMemo(() => {
    if (parsedPage < 1) return 1;
    if (parsedPage > totalPages) return totalPages;
    return parsedPage;
  }, [parsedPage, totalPages]);

  // keep the router in sync whenever the safe value disagrees with the URL param
  React.useEffect(() => {
    if (parsedPage !== safePage) {
      const targetPath = safePage === 1 ? '/products' : `/products/${safePage}`;
      navigate(targetPath, { replace: true });
    }
  }, [parsedPage, safePage, navigate]);

  // central handler so pagination controls can push the next page into the URL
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

          <ProductList
            page={safePage}
            pageSize={pageSize}
            onPageChange={handlePageChange}
          />
        </Stack>
      </Container>
    </Box>
  );
}

export default Products;
