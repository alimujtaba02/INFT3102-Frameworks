import NextLink from 'next/link';
import NextImage from 'next/image';
import React from 'react';
import {
  Box,
  Button,
  Container,
  Heading,
  SimpleGrid,
  Stack,
  Text,
} from '@chakra-ui/react';
import ProductCard from '../ui/ProductCard';
import { useProducts } from '../context/ProductContext.jsx';
import { fetchProducts } from '../lib/contentfulDelivery.js';

const HERO_IMAGE = '/images/LandingPageGraphic.png';

function Homepage() {
  const { products } = useProducts();
  const featuredProducts = React.useMemo(() => products.slice(0, 3), [products]);

  return (
    <Box as="section" bg="transparent" py={{ base: 12, md: 16 }}>
      <Container maxW="6xl" px={{ base: 6, md: 8 }}>
        <Stack spacing={{ base: 12, md: 20 }}>
          <SimpleGrid columns={{ base: 1, md: 2 }} gap={{ base: 10, md: 16 }} alignItems="stretch">
            <Stack spacing={6} h="100%" justify="center" maxW={{ base: 'full', md: 'sm' }}>
              <Heading fontFamily="'Playfair Display', serif" fontSize={{ base: '3xl', md: '4xl' }} color="brand.700" lineHeight={1.2}>
                Nourish Your Body, Naturally.
              </Heading>
              <Text fontSize={{ base: 'md', md: 'lg' }} color="earth.400" maxW="sm">
                Shop our range of natural and organic body care products that bring the spa experience home.
              </Text>
              <Button
                as={NextLink}
                href="/products"
                bg="brand.600"
                color="white"
                alignSelf="flex-start"
                size="lg"
                px={8}
                borderRadius="md"
                letterSpacing="wider"
                textTransform="uppercase"
                _hover={{ bg: 'brand.700' }}
                _active={{ bg: 'brand.800' }}
              >
                Shop Collection
              </Button>
            </Stack>

            <Box
              bg="cream.200"
              borderRadius="xl"
              overflow="hidden"
              boxShadow="soft"
              minH={{ base: '220px', md: '260px' }}
              position="relative"
            >
              <NextImage
                src={HERO_IMAGE}
                alt="Pure Essence showcase"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: 'cover' }}
              />
            </Box>
          </SimpleGrid>

          <Stack spacing={6}>
            <Heading fontFamily="'Playfair Display', serif" fontSize={{ base: '2xl', md: '3xl' }} color="earth.500">
              Featured Products
            </Heading>
            <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={{ base: 8, md: 10 }}>
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </SimpleGrid>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}

export default Homepage;

export async function getStaticProps() {
  const products = await fetchProducts();
  return {
    props: {
      initialProducts: products,
    },
    revalidate: 60,
  };
}
