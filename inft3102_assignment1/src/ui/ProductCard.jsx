import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Button,
  Card,
  Heading,
  Image,
  Stack,
  Text,
} from '@chakra-ui/react';
import { resolveProductImage } from '../utils/productImages';


function ProductCard({ product }) {
  // Defining default values for worst case scenario
  const {
    id = '00000',
    name = 'Untitled Product',
    image = 'soap',
    description = 'No description yet.',
    price = 0.0,
  } = product || {};

  // Formatting the price... need to concat to string since it is money
  const displayPrice =
    typeof price === 'number'
      ? `$${price.toFixed(2)}`
      : typeof price === 'string'
      ? price
      : '—';

  //creating a card like display for each product; taken from chakra ui docs, styled to match the mockup    
  const cardImage = resolveProductImage(image);

  return (
    <Card.Root
      as="article"
      flexDirection={{ base: 'column', md: 'row' }}
      overflow="hidden"
      maxW="2xl"
      bg="card"
      border="1px solid"
      borderColor="cream.300"
      boxShadow="soft"
      transition="all 0.2s ease"
      _hover={{ transform: 'translateY(-4px)', boxShadow: '0 16px 32px rgba(60, 42, 16, 0.16)' }}
    >
    {/*todo: get GPT to generate a placeholder image */}
      <Image
        src={cardImage}
        alt={name}
        objectFit="cover"
        maxW={{ base: '100%', md: '220px' }}
        minH={{ base: '200px', md: '100%' }}
        bg="cream.200"
      />

      <Stack flex="1" spacing={0}>
        <Card.Body px={{ base: 5, md: 6 }} py={5} flex="1">
          <Stack spacing={3}>
            <Heading fontSize="xl" fontWeight="semibold" color="earth.500" noOfLines={1}>
              {name}
            </Heading>
            <Text color="earth.400" noOfLines={2}>
              {description}
            </Text>
            <Text fontWeight="bold" fontSize="lg" color="brand.700">
              {displayPrice}
            </Text>
          </Stack>
        </Card.Body>

        <Card.Footer px={{ base: 5, md: 6 }} pb={5} pt={0}>
          <Button
            as={RouterLink}
            to={`/product/${id}`}
            bg="brand.600"
            color="white"
            size="sm"
            fontWeight="semibold"
            letterSpacing="wider"
            textTransform="uppercase"
            borderRadius="md"
            _hover={{ bg: 'brand.700' }}
            _active={{ bg: 'brand.800' }}
          >
            View Details
          </Button>
        </Card.Footer>
      </Stack>
    </Card.Root>
  );
}

export default ProductCard;
