import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Button,
  Container,
  Heading,
  Image,
  SimpleGrid,
  Stack,
  Text,
} from '@chakra-ui/react';
import products from '../data/products.json';
import ProductCard from '../ui/ProductCard';

const heroImage = 'https://images.unsplash.com/photo-1615485290382-7fce88f3b716?auto=format&fit=crop&w=900&q=80';

// Home page designed to mirror the mockup layout
function Homepage() {
  const featuredProducts = products.slice(0, 3);

  return (
    <Box as="main" bg="transparent" py={{ base: 12, md: 16 }}>
      <Container maxW="6xl" px={{ base: 6, md: 8 }}>
        <Stack spacing={{ base: 12, md: 20 }}>
          {/* A hero section; just an overview of what the company sells */}
          {/* todo: ask GPT to generate an image for this */}
          <SimpleGrid columns={{ base: 1, md: 2 }} gap={{ base: 10, md: 16 }} alignItems="center">
            <Stack spacing={6}>
              <Heading fontFamily="'Playfair Display', serif" fontSize={{ base: '3xl', md: '4xl' }} color="brand.700" lineHeight={1.2}>
                Nourish Your Body, Naturally.
              </Heading>
              <Text fontSize={{ base: 'md', md: 'lg' }} color="earth.400" maxW="sm">
                Shop our range of natural and organic body care products that bring the spa experience home.
              </Text>
              <Button
                as={RouterLink}
                to="/products"
                bg="brand.600"
                color="white"
                alignSelf={{ base: 'flex-start', md: 'flex-start' }}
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

            <Box bg="cream.200" borderRadius="xl" p={10} display="flex" justifyContent="center" alignItems="center" boxShadow="soft">
              <Image src={heroImage} alt="Pure Essence showcase" maxH="220px" objectFit="contain" />
            </Box>
          </SimpleGrid>

          {/* Featured products */}
          {/* todo: turn this into a carousel, add a section for featured into the JSON... making it a grid for now */}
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
