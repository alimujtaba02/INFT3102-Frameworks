import React from 'react';
import { Link as RouterLink, useParams } from 'react-router-dom';
import {
  Badge,
  Box,
  Button,
  Container,
  Heading,
  Image,
  SimpleGrid,
  Stack,
  Separator,
  Text,
} from '@chakra-ui/react';
import products from '../data/products.json';

// Product detail page styled to mirror the mockup's detail layout
function ProductDetail() {
// Using useParams to extract the product ID from the URL
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id, 10));

  //creating a page if the user inputs an ID which does not exist
  if (!product) {
    return (
      <Container maxW="4xl" py={16} px={{ base: 6, md: 8 }}>
        <Stack spacing={4} align="center">
          <Heading fontFamily="'Playfair Display', serif" color="earth.500">
            Product Not Found
          </Heading>
          <Button as={RouterLink} to="/products" variant="outline" colorScheme="brand">
            Back to Products
          </Button>
        </Stack>
      </Container>
    );
  }

  //creating a constructor for the product details
  const { name, description, longDescription, price, category, stock, specs, image } = product;

  return (
    <Box as="section" py={{ base: 12, md: 16 }}>
      <Container maxW="6xl" px={{ base: 6, md: 8 }}>
        <Button
          as={RouterLink}
          to="/products"
          variant="ghost"
          color="brand.700"
          mb={8}
          leftIcon={<Box as="span" fontSize="lg">←</Box>}
        >
          Back to Products
        </Button>

        <SimpleGrid columns={{ base: 1, md: 2 }} gap={{ base: 10, md: 16 }} alignItems="start">
          <Box bg="cream.200" borderRadius="xl" p={{ base: 6, md: 8 }} boxShadow="soft">
            <Image src={image} alt={name} w="100%" h="100%" objectFit="cover" borderRadius="lg" bg="cream.100" />
          </Box>

          <Stack spacing={6}>
            <div>
              <Heading fontFamily="'Playfair Display', serif" fontSize={{ base: '2xl', md: '3xl' }} color="earth.500">
                {name}
              </Heading>
              <Text fontSize="lg" color="brand.700" fontWeight="bold" mt={2}>
                ${price.toFixed(2)}
              </Text>
            </div>

            <Text color="earth.400" fontSize="md">
              {longDescription || description}
            </Text>

            <Stack direction={{ base: 'column', sm: 'row' }} spacing={3}>
              {category && (
                <Badge bg="cream.300" color="earth.500" px={3} py={1} borderRadius="full">
                  {category}
                </Badge>
              )}
              {stock && (
                <Badge bg="cream.300" color="earth.500" px={3} py={1} borderRadius="full">
                  {stock}
                </Badge>
              )}
            </Stack>

            {specs && (
              <Stack spacing={4}>
                <Separator borderColor="divider" />
                <Heading fontSize="lg" color="earth.500" fontFamily="'Playfair Display', serif">
                  Specifications
                </Heading>
                <SimpleGrid columns={{ base: 1, sm: 2 }} spacing={4}>
                  {Object.entries(specs).map(([label, value]) => (
                    <Box
                      key={label}
                      bg="cream.100"
                      borderRadius="md"
                      p={4}
                      border="1px solid"
                      borderColor="cream.300"
                    >
                      <Text fontSize="xs" textTransform="uppercase" letterSpacing="wider" color="subtle" mb={1}>
                        {label}
                      </Text>
                      <Text color="earth.400" fontWeight="semibold">
                        {value}
                      </Text>
                    </Box>
                  ))}
                </SimpleGrid>
              </Stack>
            )}
          </Stack>
        </SimpleGrid>
      </Container>
    </Box>
  );
}

export default ProductDetail;
