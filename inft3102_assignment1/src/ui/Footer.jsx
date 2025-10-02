import React from 'react';
import { Box, Container, Flex, Text } from '@chakra-ui/react';

// Now remaking the footer using Chakra UI and the mockup
function Footer() {
  return (
    <Box
      as="footer"
      bg="#f2e8d6"
      borderTop="1px solid"
      borderColor="blackAlpha.200"
      mt={16}
    >
      <Container maxW="6xl" px={{ base: 6, md: 8 }} py={8}>
        <Flex direction={{ base: 'column', md: 'row' }} align="center" justify="space-between" gap={4}>
          <Text fontSize="sm" color="brand.700" textAlign={{ base: 'center', md: 'left' }}>
            Pure Essence — Organic body &amp; home essentials
          </Text>
          
          <Text fontSize="sm" color="brand.700" textAlign={{ base: 'center', md: 'right' }}>
            &copy; 2025 Pure Essence
          </Text>
        </Flex>
      </Container>
    </Box>
  );
}

export default Footer;
