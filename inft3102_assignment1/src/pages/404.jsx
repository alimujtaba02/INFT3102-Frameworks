import NextLink from 'next/link';
import { Box, Button, Container, Heading, Stack, Text } from '@chakra-ui/react';

function NotFoundPage() {
  return (
    <Box as="section" py={{ base: 12, md: 16 }}>
      <Container maxW="4xl" px={{ base: 6, md: 8 }}>
        <Stack spacing={4} align="center">
          <Heading fontFamily="'Playfair Display', serif" color="earth.500" textAlign="center">
            Page not found
          </Heading>
          <Text color="earth.400" textAlign="center">
            The page you&rsquo;re looking for doesn&rsquo;t exist or may have been removed.
          </Text>
          <Stack direction={{ base: 'column', sm: 'row' }} spacing={3}>
            <Button as={NextLink} href="/products" colorScheme="brand" variant="solid">
              Back to Products
            </Button>
            <Button as={NextLink} href="/" variant="outline" colorScheme="brand">
              Go Home
            </Button>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}

export default NotFoundPage;
