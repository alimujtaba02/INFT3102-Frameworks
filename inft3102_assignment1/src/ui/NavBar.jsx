import React from 'react';
import NextLink from 'next/link';
import { useRouter } from 'next/router';
import { HStack, Link as ChakraLink } from '@chakra-ui/react';

// implementing chakra styling
function NavBar() {
  const router = useRouter();

  const linkStyles = (href) => {
    const { asPath } = router;
    const isActive = href === '/' ? asPath === '/' : asPath.startsWith(href);
    return {
      px: 1,
      fontSize: 'sm',
      fontWeight: 'semibold',
      letterSpacing: 'wider',
      textTransform: 'uppercase',
      color: isActive ? 'brand.900' : 'brand.700',
      borderBottom: isActive ? '2px solid' : 'none',
      borderColor: isActive ? 'brand.600' : 'transparent',
      _hover: { color: 'brand.800' },
    };
  };

  return (
    <HStack as="nav" spacing={{ base: 6, md: 10 }} align="center">
      <NavItem href="/" styles={linkStyles('/')} label="Home" />
      <NavItem href="/products" styles={linkStyles('/products')} label="Products" />
    </HStack>
  );
}

function NavItem({ href, styles, label }) {
  return (
    <ChakraLink as={NextLink} href={href} {...styles}>
      {label}
    </ChakraLink>
  );
}

export default NavBar;
