import React from 'react';
import { Box, Flex, SimpleGrid, Stack, Text, chakra } from '@chakra-ui/react';
import PaginationControls from './Pagination.jsx'
import ProductCard from './ProductCard.jsx';

const ALL_CATEGORY = 'ALL';
const CategorySelect = chakra('select');

function ProductList({ products = [], page: controlledPage, pageSize = 10, onPageChange }) {
  // track which category is currently active in the filter dropdown
  const [selectedCategory, setSelectedCategory] = React.useState(ALL_CATEGORY);
  // detect whether the parent is controlling pagination via props, otherwise manage it here
  const isControlled = typeof controlledPage === 'number' && typeof onPageChange === 'function';
  const [internalPage, setInternalPage] = React.useState(1);

  // build a sorted list of unique categories every time the product data changes
  const categories = React.useMemo(() => {
    const unique = new Set();
    products.forEach((product) => {
      if (product?.category) {
        unique.add(product.category);
      }
    });
    return [ALL_CATEGORY, ...Array.from(unique).sort((a, b) => a.localeCompare(b))];
  }, [products]);

  // if the available categories change under us (e.g. data refresh), fall back to "All"
  React.useEffect(() => {
    if (!categories.includes(selectedCategory)) {
      setSelectedCategory(ALL_CATEGORY);
      if (isControlled) {
        onPageChange?.(1);
      } else {
        setInternalPage(1);
      }
    }
  }, [categories, selectedCategory, isControlled, onPageChange]);

  // re-run the filter every time the active category or product data changes
  const filteredProducts = React.useMemo(() => {
    if (selectedCategory === ALL_CATEGORY) {
      return products;
    }
    return products.filter((product) => product?.category === selectedCategory);
  }, [products, selectedCategory]);

  // collect pagination stats so the grid knows how many items to show per page
  const currentPage = isControlled ? controlledPage : internalPage;
  const effectivePageSize = pageSize > 0 ? pageSize : 10;
  const totalCount = filteredProducts.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / effectivePageSize));
  const safePage = Math.min(Math.max(currentPage, 1), totalPages);

  // guard against the current page drifting out of range as filters or data change
  React.useEffect(() => {
    if (currentPage !== safePage) {
      if (isControlled) {
        onPageChange(safePage);
      } else {
        setInternalPage(safePage);
      }
    }
  }, [currentPage, safePage, isControlled, onPageChange]);

  // slice the filtered products down to just the items backing the current page
  const startIndex = (safePage - 1) * effectivePageSize;
  const visibleProducts = filteredProducts.slice(startIndex, startIndex + effectivePageSize);

  const handleCategoryChange = (event) => {
    const nextCategory = event.target.value;
    setSelectedCategory(nextCategory);
    // bounce back to page one whenever the filter toggles so results always exist
    if (isControlled) {
      onPageChange?.(1);
    } else {
      setInternalPage(1);
    }
  };

  // wire up the pagination control to either update the URL (controlled) or local state (uncontrolled)
  const handlePageChange = (nextPage) => {
    if (isControlled) {
      onPageChange(nextPage);
    } else {
      setInternalPage(nextPage);
    }
  };

  return (
    <Stack spacing={6}>
      {categories.length > 1 && (
        <Flex justify="flex-end" align="center" gap={3}>
          <Text fontSize="sm" color="earth.400">
            Filter by
          </Text>
          <CategorySelect
            value={selectedCategory}
            onChange={handleCategoryChange}
            maxW="220px"
            bg="cream.100"
            border="1px solid"
            borderColor="cream.300"
            borderRadius="md"
            px={3}
            py={2}
            cursor="pointer"
            _hover={{ borderColor: 'brand.500' }}
            _focus={{ borderColor: 'brand.600', boxShadow: '0 0 0 1px var(--chakra-colors-brand-600)' }}
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category === ALL_CATEGORY ? 'All Categories' : category}
              </option>
            ))}
          </CategorySelect>
        </Flex>
      )}

      {visibleProducts.length > 0 ? (
        <SimpleGrid columns={{ base: 1, md: 2 }} spacing={{ base: 8, md: 10 }}>
          {visibleProducts.map((product) => (
            <ProductCard key={product.id ?? product.name} product={product} />
          ))}
        </SimpleGrid>
      ) : (
        <Box
          textAlign="center"
          py={10}
          borderRadius="lg"
          border="1px solid"
          borderColor="cream.300"
          bg="cream.100"
        >
          <Text color="earth.400">No products found for this filter.</Text>
        </Box>
      )}

      {totalPages > 1 && (
        <PaginationControls
          page={safePage}
          pageSize={effectivePageSize}
          totalCount={totalCount}
          onChange={handlePageChange}
        />
      )}
    </Stack>
  );
}

export default ProductList;
