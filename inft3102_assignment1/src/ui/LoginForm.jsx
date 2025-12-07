import { useState } from 'react';
import { Box, Button, HStack, Input, InputGroup, Stack, Text, VisuallyHidden } from '@chakra-ui/react';
import { UseAuth } from '../context/AuthContext.jsx';

function LoginForm() {
  const { login, logout, user, loading } = UseAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState(null); // 'success' | 'error'

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus(null);
    const result = await login(email, password);
    setStatus(result.success ? 'success' : 'error');
  }

  async function handleLogout() {
    setStatus(null);
    await logout();
  }

  const isLoggedIn = Boolean(user);

  return (
    <Box
      as={isLoggedIn ? 'div' : 'form'}
      onSubmit={isLoggedIn ? undefined : handleSubmit}
      bg={{ base: 'transparent', md: 'cream.100' }}
      border={{ base: 'none', md: '1px solid' }}
      borderColor={{ base: 'transparent', md: 'cream.300' }}
      borderRadius={{ base: 'none', md: 'lg' }}
      px={{ base: 2, md: 3 }}
      py={{ base: 1, md: 2 }}
      boxShadow={{ base: 'none', md: 'sm' }}
      width={{ base: '100%', md: 'auto' }}
    >
      <Stack
        direction={{ base: 'column', md: 'row' }}
        spacing={{ base: 2, md: 2 }}
        align={{ base: 'stretch', md: 'center' }}
      >
        {!isLoggedIn && (
          <>
            <VisuallyHidden as="label" htmlFor="navbar-email">
              Email
            </VisuallyHidden>
            <InputGroup>
              <Input
                id="navbar-email"
                type="email"
                size={{ base: 'sm', md: 'sm' }}
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                isDisabled={loading}
                bg="white"
                borderRadius="md"
              />
            </InputGroup>

            <VisuallyHidden as="label" htmlFor="navbar-password">
              Password
            </VisuallyHidden>
            <InputGroup>
              <Input
                id="navbar-password"
                type="password"
                size={{ base: 'sm', md: 'sm' }}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                isDisabled={loading}
                bg="white"
                borderRadius="md"
              />
            </InputGroup>

            <Button
              type="submit"
              size={{ base: 'sm', md: 'sm' }}
              colorScheme="brand"
              variant="solid"
              isDisabled={loading}
              width={{ base: '100%', md: 'auto' }}
            >
              Login
            </Button>
          </>
        )}

        {isLoggedIn && (
          <HStack spacing={2} align="center" flexWrap="wrap">
            <Text fontSize={{ base: 'xs', md: 'sm' }} color="earth.500">
              Signed in
            </Text>
            <Button
              size={{ base: 'xs', md: 'sm' }}
              colorScheme="brand"
              variant="outline"
              onClick={handleLogout}
              isDisabled={loading}
              width={{ base: '100%', md: 'auto' }}
            >
              Logout
            </Button>
          </HStack>
        )}
      </Stack>

      {!isLoggedIn && status && (
        <Box
          mt={2}
          px={{ base: 2, md: 3 }}
          py={{ base: 1, md: 2 }}
          fontSize={{ base: 'xs', md: 'sm' }}
          borderRadius="md"
          border="1px solid"
          borderColor={status === 'success' ? 'brand.400' : 'red.200'}
          bg={status === 'success' ? 'brand.50' : 'red.50'}
          color={status === 'success' ? 'brand.700' : 'red.600'}
        >
          {status === 'success' ? 'Logged in' : 'Try again'}
        </Box>
      )}
    </Box>
  );
}

export default LoginForm;
