import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import {
  Box,
  Button,
  Container,
  Heading,
  Spinner,
  Text,
  Stack,
  SimpleGrid,
  HStack,
} from '@chakra-ui/react';
import { FiEdit, FiTrash2 } from 'react-icons/fi';
import { UseAuth } from '../../context/AuthContext.jsx';

function DashboardPage() {
  const { user, loading: authLoading } = UseAuth();
  const router = useRouter();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [actionMessage, setActionMessage] = useState(null);

  useEffect(() => {
    if (authLoading) return;
    if (!user || user.role !== 'admin') {
      setLoading(false);
      return;
    }

    async function loadProducts() {
      try {
        const res = await fetch('/api/products');
        const data = await res.json();
        if (res.ok) {
          setProducts(data.products || []);
        } else {
          setError(data.error || 'Failed to load products');
        }
      } catch (err) {
        setError('Failed to load products');
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, [authLoading, user]);

  async function handleDelete(id) {
    setActionMessage(null);
    const confirmed = typeof window === 'undefined' ? true : window.confirm('Delete this product?');
    if (!confirmed) return;
    try {
      const res = await fetch(`/api/products/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setProducts((prev) => prev.filter((p) => p.id !== id));
        setActionMessage('Product deleted');
      } else {
        const data = await res.json().catch(() => ({}));
        setActionMessage(data.error || 'Delete failed');
      }
    } catch (err) {
      setActionMessage('Delete failed');
    }
  }

  function handleEdit(id) {
    router.push(`/dashboard/edit/${id}`);
  }

  const isAdmin = user && user.role === 'admin';

  return (
    <Box as="section" py={{ base: 12, md: 16 }}>
      <Container maxW="6xl" px={{ base: 4, md: 8 }}>
        <Heading fontSize={{ base: 'xl', md: '3xl' }} mb={6} color="earth.500">
          Admin Dashboard
        </Heading>

        {!isAdmin && !authLoading && (
          <Text color="earth.400">You do not have permission to view this page.</Text>
        )}

        {(authLoading || loading) && (
          <Stack direction="row" spacing={3} align="center" color="earth.400">
            <Spinner size="sm" />
            <Text>Loading products...</Text>
          </Stack>
        )}

        {error && (
          <Text color="red.500" mb={4}>
            {error}
          </Text>
        )}

        {isAdmin && !loading && !error && (
          <Stack spacing={3}>
            {products.map((product) => (
              <Box
                key={product.id}
                bg="cream.100"
                border="1px solid"
                borderColor="cream.300"
                borderRadius="lg"
                boxShadow="sm"
                px={{ base: 3, md: 4 }}
                py={{ base: 3, md: 4 }}
              >
                <Stack spacing={2}>
                  <SimpleGrid columns={{ base: 2, md: 4 }} gap={{ base: 2, md: 4 }}>
                    <Stack spacing={1}>
                      <Text fontSize="xs" textTransform="uppercase" color="subtle" letterSpacing="wider">
                        Name
                      </Text>
                      <Text fontWeight="semibold" color="earth.500" fontSize={{ base: 'sm', md: 'md' }}>
                        {product.name}
                      </Text>
                    </Stack>

                    <Stack spacing={1}>
                      <Text fontSize="xs" textTransform="uppercase" color="subtle" letterSpacing="wider">
                        Price
                      </Text>
                      <Text color="earth.400" fontSize={{ base: 'sm', md: 'md' }}>
                        {typeof product.price === 'number'
                          ? `$${product.price.toFixed(2)}`
                          : product.price}
                      </Text>
                    </Stack>

                    <Stack spacing={1}>
                      <Text fontSize="xs" textTransform="uppercase" color="subtle" letterSpacing="wider">
                        Author
                      </Text>
                      <Text color="earth.400" fontSize={{ base: 'sm', md: 'md' }}>
                        {product.author || '—'}
                      </Text>
                    </Stack>

                    <Stack spacing={1}>
                      <Text fontSize="xs" textTransform="uppercase" color="subtle" letterSpacing="wider">
                        Category
                      </Text>
                      <Text color="earth.400" fontSize={{ base: 'sm', md: 'md' }}>
                        {product.category || '—'}
                      </Text>
                    </Stack>
                  </SimpleGrid>

                  <HStack
                    justify="flex-end"
                    spacing={{ base: 2, md: 3 }}
                    pt={{ base: 2, md: 0 }}
                    flexWrap="wrap"
                  >
                    <Button
                      size={{ base: 'xs', md: 'sm' }}
                      colorScheme="brand"
                      variant="solid"
                      leftIcon={<FiEdit />}
                      onClick={() => handleEdit(product.id)}
                      width={{ base: 'full', md: 'auto' }}
                    >
                      Edit
                    </Button>
                    <Button
                      size={{ base: 'xs', md: 'sm' }}
                      colorScheme="red"
                      variant="ghost"
                      leftIcon={<FiTrash2 />}
                      onClick={() => handleDelete(product.id)}
                      _hover={{ bg: 'red.50', color: 'red.600' }}
                      width={{ base: 'full', md: 'auto' }}
                    >
                      Delete
                    </Button>
                  </HStack>
                </Stack>
              </Box>
            ))}

            {products.length === 0 && (
              <Box
                bg="cream.100"
                border="1px solid"
                borderColor="cream.300"
                borderRadius="lg"
                boxShadow="sm"
                px={{ base: 3, md: 4 }}
                py={{ base: 4, md: 4 }}
                textAlign="center"
                color="earth.400"
              >
                No products found.
              </Box>
            )}
          </Stack>
        )}

        {actionMessage && (
          <Text mt={4} fontSize="sm" color="earth.500">
            {actionMessage}
          </Text>
        )}
      </Container>
    </Box>
  );
}

export default DashboardPage;
