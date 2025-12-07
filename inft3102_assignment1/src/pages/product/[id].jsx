import NextImage from 'next/image';
import NextLink from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/router';
import {
  Badge,
  Box,
  Button,
  Container,
  Heading,
  Separator,
  SimpleGrid,
  Stack,
  Text,
} from '@chakra-ui/react';
import { FiEdit, FiTrash2 } from 'react-icons/fi';
import { resolveProductImage } from '../../utils/productImages';
import { fetchProductById, fetchProducts } from '../../lib/contentfulDelivery';
import { UseAuth } from '../../context/AuthContext.jsx';

function ProductDetailPage({ product }) {
  const { user } = UseAuth();
  const router = useRouter();
  const [actionMessage, setActionMessage] = useState(null);

  if (!product) {
    return (
      <Container maxW="4xl" py={16} px={{ base: 6, md: 8 }}>
        <Stack spacing={4} align="center">
          <Heading fontFamily="'Playfair Display', serif" color="earth.500">
            Product Not Found
          </Heading>
          <Button as={NextLink} href="/products" variant="outline" colorScheme="brand">
            Back to Products
          </Button>
        </Stack>
      </Container>
    );
  }

  const {
    name,
    author,
    description,
    longDescription,
    price,
    category,
    stock,
    specs = {},
    image,
    texture,
    scentProfile,
    keyIngredients = [],
    notes = {},
  } = product;

  const displayPrice =
    typeof price === 'number'
      ? `$${price.toFixed(2)}`
      : typeof price === 'string'
      ? price
      : '—';

  const profileSpecs = [
    { label: 'Texture', value: texture },
    { label: 'Scent Profile', value: scentProfile },
    {
      label: 'Key Ingredients',
      value: keyIngredients.length ? keyIngredients.join(', ') : undefined,
    },
  ].filter((detail) => Boolean(detail.value));

  const noteDetails = [
    { label: 'Top Notes', value: notes.top },
    { label: 'Base Notes', value: notes.base },
  ].filter((detail) => Boolean(detail.value));

  const additionalSpecs = [];
  if (specs.Weight) additionalSpecs.push({ label: 'Weight', value: specs.Weight });
  if (specs.Dimensions) additionalSpecs.push({ label: 'Dimensions', value: specs.Dimensions });
  if (!specs.Dimensions && specs.Volume)
    additionalSpecs.push({ label: 'Volume', value: specs.Volume });
  if (specs['Burn Time'])
    additionalSpecs.push({ label: 'Burn Time', value: specs['Burn Time'] });
  if (specs['Skin Type'])
    additionalSpecs.push({ label: 'Skin Type', value: specs['Skin Type'] });

  const canEdit =
    user &&
    (user.role === 'admin' ||
      (product.author && user.email && product.author.toLowerCase() === user.email.toLowerCase()));
  const canDelete = user && user.role === 'admin';

  async function handleDelete() {
    setActionMessage(null);
    const confirmed = typeof window === 'undefined' ? true : window.confirm('Delete this product?');
    if (!confirmed) return;
    try {
      const res = await fetch(`/api/products/${product.id}`, { method: 'DELETE' });
      if (res.ok) {
        setActionMessage('Deleted');
        router.push('/products');
      } else {
        const data = await res.json().catch(() => ({}));
        setActionMessage(data.error || 'Delete failed');
      }
    } catch (error) {
      setActionMessage('Delete failed');
    }
  }

  function handleEdit() {
    setActionMessage(null);
    router.push(`/dashboard/edit/${product.id}`);
  }

  return (
    <Box as="section" py={{ base: 12, md: 16 }}>
      <Container maxW="6xl" px={{ base: 6, md: 8 }}>
        <Button
          as={NextLink}
          href="/products"
          variant="ghost"
          color="brand.700"
          mb={8}
          leftIcon={<Box as="span" fontSize="lg">←</Box>}
        >
          Back to Products
        </Button>

        {(canEdit || canDelete) && (
          <Stack
            direction={{ base: 'column', sm: 'row' }}
            spacing={3}
            mb={6}
            bg="cream.100"
            border="1px solid"
            borderColor="cream.300"
            borderRadius="lg"
            p={{ base: 3, md: 4 }}
            alignItems={{ base: 'stretch', sm: 'center' }}
            boxShadow="sm"
          >
            <Text fontSize={{ base: 'sm', md: 'md' }} color="earth.500" fontWeight="semibold">
              Manage listing
            </Text>
            <Stack direction={{ base: 'column', sm: 'row' }} spacing={2} flex="1" justify="flex-end">
              {canEdit && (
                <Button
                  size={{ base: 'sm', md: 'sm' }}
                  colorScheme="brand"
                  variant="solid"
                  onClick={handleEdit}
                  leftIcon={<FiEdit />}
                  width={{ base: 'full', sm: 'auto' }}
                >
                  Edit
                </Button>
              )}
              {canDelete && (
                <Button
                  size={{ base: 'sm', md: 'sm' }}
                  colorScheme="red"
                  variant="ghost"
                  onClick={handleDelete}
                  leftIcon={<FiTrash2 />}
                  _hover={{ bg: 'red.50', color: 'red.600' }}
                  width={{ base: 'full', sm: 'auto' }}
                >
                  Delete
                </Button>
              )}
            </Stack>
            {actionMessage && (
              <Text fontSize="sm" color="earth.500">
                {actionMessage}
              </Text>
            )}
          </Stack>
        )}

        <SimpleGrid columns={{ base: 1, md: 2 }} gap={{ base: 10, md: 16 }} alignItems="start">
          <Box
            bg="cream.200"
            borderRadius="xl"
            p={{ base: 6, md: 8 }}
            boxShadow="soft"
            position="relative"
            minH={{ base: '320px', md: '480px' }}
          >
            <NextImage
              src={resolveProductImage(image)}
              alt={name}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              style={{ objectFit: 'cover', borderRadius: '0.75rem' }}
            />
          </Box>

          <Stack spacing={6}>
            <div>
              <Heading fontFamily="'Playfair Display', serif" fontSize={{ base: '2xl', md: '3xl' }} color="earth.500">
                {name}
              </Heading>
              <Text fontSize="lg" color="brand.700" fontWeight="bold" mt={2}>
                {displayPrice}
              </Text>
              {author && (
                <Box mt={3}>
                  <Text fontSize="xs" textTransform="uppercase" letterSpacing="wider" color="subtle">
                    Vendor
                  </Text>
                  <Text fontWeight="semibold" color="earth.500">
                    {author}
                  </Text>
                </Box>
              )}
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

            {(profileSpecs.length > 0 || noteDetails.length > 0 || additionalSpecs.length > 0) && (
              <Stack spacing={4}>
                <Separator borderColor="divider" />
                <Heading fontSize="lg" color="earth.500" fontFamily="'Playfair Display', serif">
                  Specifications
                </Heading>

                {(profileSpecs.length > 0 || noteDetails.length > 0) && (
                  <SimpleGrid columns={{ base: 1, sm: 2 }} spacing={4}>
                    {profileSpecs.map(({ label, value }) => (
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

                    {noteDetails.length > 0 && (
                      <Box
                        bg="cream.100"
                        borderRadius="md"
                        p={4}
                        border="1px solid"
                        borderColor="cream.300"
                      >
                        <Text fontSize="xs" textTransform="uppercase" letterSpacing="wider" color="subtle" mb={3}>
                          Notes
                        </Text>
                        <Stack spacing={1} color="earth.400" fontWeight="semibold">
                          {noteDetails.map(({ label, value }) => (
                            <Text key={label}>
                              <Box as="span" fontWeight="medium" color="earth.500">{label}:</Box> {value}
                            </Text>
                          ))}
                        </Stack>
                      </Box>
                    )}
                  </SimpleGrid>
                )}

                {additionalSpecs.length > 0 && (
                  <SimpleGrid columns={{ base: 1, sm: 2 }} spacing={4}>
                    {additionalSpecs.map(({ label, value }) => (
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
                )}
              </Stack>
            )}
          </Stack>
        </SimpleGrid>
      </Container>
    </Box>
  );
}

export async function getStaticPaths() {
  const products = await fetchProducts();
  const paths = products.map((product) => ({
    params: { id: product.id.toString() },
  }));

  return {
    paths,
    fallback: 'blocking',
  };
}

export async function getStaticProps({ params }) {
  const [product, initialProducts] = await Promise.all([
    fetchProductById(params.id),
    fetchProducts(),
  ]);

  if (!product) {
    return { notFound: true };
  }

  return {
    props: {
      product,
      initialProducts,
    },
    revalidate: 60,
  };
}

export default ProductDetailPage;
