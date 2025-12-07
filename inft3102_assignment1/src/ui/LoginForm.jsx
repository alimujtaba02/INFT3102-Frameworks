import { useState } from 'react';
import { Box, Button, HStack, Input, InputGroup, Text, VisuallyHidden } from '@chakra-ui/react';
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
      bg="cream.100"
      border="1px solid"
      borderColor="cream.300"
      borderRadius="lg"
      px={3}
      py={2}
      boxShadow="sm"
    >
      <HStack spacing={2} align="center">
        {!isLoggedIn && (
          <>
            <VisuallyHidden as="label" htmlFor="navbar-email">
              Email
            </VisuallyHidden>
            <InputGroup maxW="150px">
              <Input
                id="navbar-email"
                type="email"
                size="xs"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                isDisabled={loading}
                bg="white"
              />
            </InputGroup>

            <VisuallyHidden as="label" htmlFor="navbar-password">
              Password
            </VisuallyHidden>
            <InputGroup maxW="130px">
              <Input
                id="navbar-password"
                type="password"
                size="xs"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                isDisabled={loading}
                bg="white"
              />
            </InputGroup>

            <Button
              type="submit"
              size="xs"
              colorScheme="brand"
              variant="solid"
              isDisabled={loading}
            >
              Login
            </Button>
          </>
        )}

        {isLoggedIn && (
          <HStack spacing={2} align="center">
            <Text fontSize="sm" color="earth.500">
              Signed in
            </Text>
            <Button
              size="xs"
              colorScheme="brand"
              variant="outline"
              onClick={handleLogout}
              isDisabled={loading}
            >
              Logout
            </Button>
          </HStack>
        )}
      </HStack>

      {!isLoggedIn && status && (
        <Box
          mt={2}
          px={2}
          py={1}
          fontSize="xs"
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
