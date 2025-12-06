import { useRouter } from 'next/router';
import React from 'react';
import {
  Box,
  Container,
  Heading,
  Stack,
  Text,
} from '@chakra-ui/react';
import ProductList from '../../ui/ProductList';
import { fetchProducts, fetchProductsPage } from '../../lib/contentfulDelivery.js';

const DEFAULT_PAGE = 1;
const PAGE_SIZE = 10;

function parsePageParam(param) {
  const value = Array.isArray(param) ? param[0] : param;
  const numeric = parseInt(value ?? `${DEFAULT_PAGE}`, 10);
  if (Number.isNaN(numeric) || numeric < 1) {
    return DEFAULT_PAGE;
  }
  return numeric;
}

function ProductsPage({ page, pageProducts, totalCount, pageSize = PAGE_SIZE }) {
  const router = useRouter();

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

          <ProductList
            products={pageProducts}
            page={page}
            pageSize={pageSize}
            totalCount={totalCount}
            onPageChange={handlePageChange}
          />
        </Stack>
      </Container>
    </Box>
  );
}

export async function getStaticPaths() {
  const { total } = await fetchProductsPage({ page: 1, pageSize: PAGE_SIZE });
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const paths = Array.from({ length: totalPages }).map((_, index) => {
    const pageNumber = index + 1;
    if (pageNumber === 1) {
      return { params: { page: [] } };
    }
    return { params: { page: [`${pageNumber}`] } };
  });

  return {
    paths,
    fallback: 'blocking',
  };
}

export async function getStaticProps({ params }) {
  const currentPage = parsePageParam(params?.page);
  const { items: pageProducts, total } = await fetchProductsPage({
    page: currentPage,
    pageSize: PAGE_SIZE,
  });

  if (pageProducts.length === 0 && currentPage !== 1) {
    return { notFound: true };
  }

  const initialProducts = await fetchProducts();

  return {
    props: {
      page: currentPage,
      pageProducts,
      totalCount: total,
      pageSize: PAGE_SIZE,
      initialProducts,
    },
    revalidate: 60,
  };
}

export default ProductsPage;
