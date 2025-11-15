import React from 'react';
import {
  Box,
  Button,
  Divider,
  Heading,
  Radio,
  RadioGroup,
  RangeSlider,
  RangeSliderFilledTrack,
  RangeSliderThumb,
  RangeSliderTrack,
  Stack,
  Text,
} from '@chakra-ui/react';
import { useProducts } from '../context/ProductContext.jsx';

const SelectField = Box.withComponent('select');

function formatCurrency(value) {
  return new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD' }).format(value);
}

function ProductFilters() {
  const {
    categories,
    category,
    setCategory,
    scents,
    scent,
    setScent,
    priceBounds,
    priceRange,
    setPriceRange,
    stockStatus,
    setStockStatus,
    resetFilters,
    ALL_CATEGORY,
    ALL_SCENT,
    STOCK_STATES,
  } = useProducts();

  const [minPrice, maxPrice] = priceRange;
  const sliderStep = Math.max(0.5, Math.round((priceBounds.max - priceBounds.min) / 40) || 1);

  const handlePriceChange = (values) => {
    if (!Array.isArray(values) || values.length !== 2) return;
    const [nextMin, nextMax] = values;
    setPriceRange([Math.min(nextMin, nextMax), Math.max(nextMin, nextMax)]);
  };

  return (
    <Stack spacing={8} position="sticky" top={{ base: '0', lg: '6rem' }}>
      <Stack spacing={3}>
        <Heading fontSize="lg" color="earth.500">
          Filters
        </Heading>
        <Text fontSize="sm" color="earth.400">
          Refine the catalogue to find the perfect match for your ritual.
        </Text>
      </Stack>

      <Stack spacing={4}>
        <Text fontSize="sm" fontWeight="semibold" textTransform="uppercase" letterSpacing="wider" color="earth.400">
          Category
        </Text>
        <SelectField
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          borderRadius="md"
          border="1px solid"
          borderColor="cream.300"
          bg="cream.100"
          px={3}
          py={2}
        >
          {categories.map((categoryName) => (
            <option key={categoryName} value={categoryName}>
              {categoryName === ALL_CATEGORY ? 'All Categories' : categoryName}
            </option>
          ))}
        </SelectField>
      </Stack>

      <Divider borderColor="cream.300" />

      <Stack spacing={4}>
        <Text fontSize="sm" fontWeight="semibold" textTransform="uppercase" letterSpacing="wider" color="earth.400">
          Scent Profile
        </Text>
        <SelectField
          value={scent}
          onChange={(event) => setScent(event.target.value)}
          borderRadius="md"
          border="1px solid"
          borderColor="cream.300"
          bg="cream.100"
          px={3}
          py={2}
        >
          {scents.map((scentName) => (
            <option key={scentName} value={scentName}>
              {scentName === ALL_SCENT ? 'All Scents' : scentName}
            </option>
          ))}
        </SelectField>
      </Stack>

      <Divider borderColor="cream.300" />

      <Stack spacing={4}>
        <Text fontSize="sm" fontWeight="semibold" textTransform="uppercase" letterSpacing="wider" color="earth.400">
          Price Range
        </Text>
        <Text fontSize="sm" color="earth.400">
          {formatCurrency(minPrice)} – {formatCurrency(maxPrice)}
        </Text>
        <RangeSlider
          min={priceBounds.min}
          max={priceBounds.max}
          step={sliderStep}
          value={[minPrice, maxPrice]}
          onChange={handlePriceChange}
          colorScheme="brand"
        >
          <RangeSliderTrack bg="cream.300">
            <RangeSliderFilledTrack bg="brand.600" />
          </RangeSliderTrack>
          <RangeSliderThumb index={0} boxSize={4} />
          <RangeSliderThumb index={1} boxSize={4} />
        </RangeSlider>
      </Stack>

      <Divider borderColor="cream.300" />

      <Stack spacing={4}>
        <Text fontSize="sm" fontWeight="semibold" textTransform="uppercase" letterSpacing="wider" color="earth.400">
          Availability
        </Text>
        <RadioGroup value={stockStatus} onChange={setStockStatus} colorScheme="brand">
          <Stack spacing={2}>
            <Radio value={STOCK_STATES.all}>Show Everything</Radio>
            <Radio value={STOCK_STATES.inStock}>In Stock</Radio>
            <Radio value={STOCK_STATES.outOfStock}>Out of Stock</Radio>
          </Stack>
        </RadioGroup>
      </Stack>

      <Divider borderColor="cream.300" />

      <Button
        variant="outline"
        borderColor="brand.600"
        color="brand.600"
        _hover={{ bg: 'cream.200' }}
        onClick={resetFilters}
      >
        Reset Filters
      </Button>
    </Stack>
  );
}

export default ProductFilters;
