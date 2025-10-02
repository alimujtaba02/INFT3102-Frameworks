import React from 'react';
import { Box, Container, Flex, Heading, Image } from '@chakra-ui/react';
//going to render the navbar here for aesthetics
import NavBar from './NavBar';
import logo from '../assets/logo.png';


// building a header using the theme, a logo, and a title
function Header({ title }) {
    return (
        <Box as="header" bg="#f6f0e3" borderBottom="1px solid" borderColor="blackAlpha.200" position="sticky" top="0" zIndex="docked">
            <Container maxW="6xl" px={{ base: 6, md: 8 }} py={4}>
                <Flex align="center" justify="space-between">
                    {/* Logo and BrandName*/}
                    <Flex align="center" gap={3}>
                        <Image src={logo} alt="The Pure Essence logo" boxSize="42px" />
                        <Heading fontSize={{ base: 'lg', md: 'xl' }} fontWeight="semibold" color="brand.700" letterSpacing="widest" textTransform="capitalize">
                            {title}
                        </Heading>
                    </Flex>

                    {/* adding an inline navbar */}
                    <NavBar />
                </Flex>
            </Container>
        </Box>
    );
}
export default Header;
