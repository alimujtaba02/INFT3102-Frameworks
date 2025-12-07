import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import NextLink from 'next/link';
import { Box, Button, Container, Heading, Input, Stack, Text } from '@chakra-ui/react';
import { UseAuth } from '../../../context/AuthContext.jsx';

function EditProductPage() {
  const router = useRouter();
  const { id } = router.query;
  const { user, loading: authLoading } = UseAuth();

  const [form, setForm] = useState({
    name: '',
    price: '',
    description: '',
    longDescription: '',
    category: '',
    stock: '',
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);

  // Fetch existing product data
  useEffect(() => {
    if (!id) return;
    async function fetchProduct() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`/api/products/${id}`);
        const data = await res.json();
        if (res.ok && data.product) {
          const { name, price, description, longDescription, category, stock, author } = data.product;
          setForm({
            name: name || '',
            price: price ?? '',
            description: description || '',
            longDescription: longDescription || '',
            category: category || '',
            stock: stock ?? '',
            author: author || '',
          });
        } else {
          setError(data.error || 'Failed to load product');
        }
      } catch (err) {
        setError('Failed to load product');
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [id]);

  const isAuthorized = user && form.author && (user.role === 'admin' || (user.email && user.email.toLowerCase() === form.author.toLowerCase()));

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage(null);
    setError(null);

    // Client-side RBAC check before sending
    if (!user || !isAuthorized) {
      setError('You do not have permission to edit this product.');
      return;
    }

    setSaving(true);
    try {
      const res = await fetch(`/api/products/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          price: form.price,
          description: form.description,
          longDescription: form.longDescription,
          category: form.category,
          stock: form.stock,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setMessage('Product updated');
        router.push(`/product/${id}`);
      } else {
        setError(data.error || 'Update failed');
      }
    } catch (err) {
      setError('Update failed');
    } finally {
      setSaving(false);
    }
  }

  const showForbidden = !authLoading && (!user || (form.author && !isAuthorized));

  return (
    <Box as="section" py={{ base: 10, md: 14 }}>
      <Container maxW="4xl" px={{ base: 4, md: 6 }}>
        <Stack spacing={4} mb={6}>
          <Button as={NextLink} href={`/product/${id || ''}`} variant="ghost" color="brand.700" size="sm">
            ← Back to product
          </Button>
          <Heading fontSize={{ base: '2xl', md: '3xl' }} color="earth.500">
            Edit Product
          </Heading>
        </Stack>

        {loading && <Text color="earth.400">Loading product...</Text>}
        {error && (
          <Text color="red.500" mb={4}>
            {error}
          </Text>
        )}
        {message && (
          <Text color="brand.700" mb={4}>
            {message}
          </Text>
        )}

        {showForbidden && (
          <Text color="earth.400">You do not have permission to edit this product.</Text>
        )}

        {!loading && !showForbidden && (
          <Box
            as="form"
            onSubmit={handleSubmit}
            bg="cream.100"
            border="1px solid"
            borderColor="cream.300"
            borderRadius="lg"
            p={{ base: 4, md: 6 }}
            boxShadow="sm"
          >
            <Stack spacing={4}>
              <Field label="Title">
                <Input name="name" value={form.name} onChange={handleChange} />
              </Field>

              <Field label="Price">
                <Input
                  name="price"
                  type="number"
                  step="0.01"
                  value={form.price}
                  onChange={handleChange}
                />
              </Field>

              <Field label="Description">
                <Box
                  as="textarea"
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  rows={3}
                  p={2}
                  border="1px solid"
                  borderColor="cream.300"
                  borderRadius="md"
                  bg="white"
                />
              </Field>

              <Field label="Long Description">
                <Box
                  as="textarea"
                  name="longDescription"
                  value={form.longDescription}
                  onChange={handleChange}
                  rows={4}
                  p={2}
                  border="1px solid"
                  borderColor="cream.300"
                  borderRadius="md"
                  bg="white"
                />
              </Field>

              <Field label="Category">
                <Input name="category" value={form.category} onChange={handleChange} />
              </Field>

              <Field label="Stock">
                <Input name="stock" value={form.stock} onChange={handleChange} />
              </Field>

              <Field label="Author">
                <Input value={form.author || ''} isReadOnly />
              </Field>

              <Button
                type="submit"
                colorScheme="brand"
                isLoading={saving}
                isDisabled={saving || !user}
              >
                Save changes
              </Button>
            </Stack>
          </Box>
        )}
      </Container>
    </Box>
  );
}

function Field({ label, children }) {
  return (
    <Stack spacing={1}>
      <Text fontSize="sm" color="earth.500" fontWeight="semibold">
        {label}
      </Text>
      {children}
    </Stack>
  );
}

export default EditProductPage;
