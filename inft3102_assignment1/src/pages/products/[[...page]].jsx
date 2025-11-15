import { useRouter } from 'next/router';
import React from 'react';
import {
  Box,
  Container,
  Heading,
  Stack,
  Text,
  useBreakpointValue,
} from '@chakra-ui/react';
import ProductList from '../../ui/ProductList';
import { fetchProducts } from '../../lib/contentful';

const DEFAULT_PAGE = 1;

function parsePageParam(param) {
  const value = Array.isArray(param) ? param[0] : param;
  const numeric = parseInt(value ?? `${DEFAULT_PAGE}`, 10);
  if (Number.isNaN(numeric) || numeric < 1) {
    return DEFAULT_PAGE;
  }
  return numeric;
}

function ProductsPage({ initialPage }) {
  const router = useRouter();
  const [page, setPage] = React.useState(initialPage ?? DEFAULT_PAGE);
  const pageSize = useBreakpointValue({ base: 5, md: 10 }) ?? 10;

  React.useEffect(() => {
    if (!router.isReady) return;
    setPage(parsePageParam(router.query.page));
  }, [router.isReady, router.query.page]);

  const handlePageChange = React.useCallback(
    (nextPage) => {
      const clamped = Math.max(1, nextPage);
      const targetPath = clamped === 1 ? '/products' : `/products/${clamped}`;
      router.push(targetPath);
    },
    [router],
  );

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

          <ProductList page={page} pageSize={pageSize} onPageChange={handlePageChange} />
        </Stack>
      </Container>
    </Box>
  );
}

export async function getServerSideProps({ params }) {
  const initialPage = parsePageParam(params?.page);
  const products = await fetchProducts();
  return { props: { initialPage, initialProducts: products } };
}

export default ProductsPage;
