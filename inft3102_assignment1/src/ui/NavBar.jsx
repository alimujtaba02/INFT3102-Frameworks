import React from 'react';
import { HStack, Link as ChakraLink } from '@chakra-ui/react';
import { NavLink } from 'react-router-dom';

// implementing chakra styling

//console check to make sure it still works
function NavBar() {
  return (
    <HStack
      as="nav"
      spacing={{ base: 6, md: 10 }}
      align="center"
    >
      {/* Homepage */}
      <ChakraLink
        as={NavLink}
        to="/"
        end
        px={1}
        fontSize="sm"
        fontWeight="semibold"
        letterSpacing="wider"
        textTransform="uppercase"
        color="brand.700"
        _hover={{ color: 'brand.800' }}
        _activeLink={{ color: 'brand.900', borderBottom: '2px solid', borderColor: 'brand.600' }}
      >
        Home
      </ChakraLink>

      {/* Products page */}
      <ChakraLink
        as={NavLink}
        to="/products"
        px={1}
        fontSize="sm"
        fontWeight="semibold"
        letterSpacing="wider"
        textTransform="uppercase"
        color="brand.700"
        _hover={{ color: 'brand.800' }}
        _activeLink={{ color: 'brand.900', borderBottom: '2px solid', borderColor: 'brand.600' }}
      >
        Products
      </ChakraLink>
    </HStack>
  );
}

export default NavBar;
