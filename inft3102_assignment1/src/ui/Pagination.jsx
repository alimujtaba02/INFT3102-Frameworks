//taken from the Chakra UI docs and styled to match the mockup
import React from 'react';
import {
  ButtonGroup,
  IconButton,
  PaginationItems,
  PaginationNextTrigger,
  PaginationPrevTrigger,
  PaginationRoot,
} from '@chakra-ui/react';
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi';

const baseButtonStyles = {
  borderRadius: 'full',
  border: '1px solid',
  borderColor: 'cream.300',
  bg: 'transparent',
  color: 'earth.400',
  fontWeight: 'medium',
  minW: '36px',
  minH: '36px',
  _hover: { bg: 'cream.200' },
  _disabled: { opacity: 0.4, cursor: 'not-allowed', bg: 'cream.100' },
};

// wraps Chakra's pagination primitives with site styling
function PaginationControls({ page, pageSize, totalCount, onChange }) {
  return (
    <PaginationRoot
      count={totalCount}
      pageSize={pageSize}
      page={page}
      onPageChange={({ page: nextPage }) => onChange(nextPage)}
    >
      <ButtonGroup spacing={2} variant="ghost" justifyContent="center">
        <PaginationPrevTrigger asChild>
          <IconButton aria-label="Previous page" {...baseButtonStyles}>
            <HiChevronLeft />
          </IconButton>
        </PaginationPrevTrigger>

        <PaginationItems
          render={(item) => {
            const isActive = item.value === page;
            return (
              <IconButton
                key={item.value}
                aria-label={`Page ${item.value}`}
                {...baseButtonStyles}
                borderColor={isActive ? 'brand.600' : baseButtonStyles.borderColor}
                bg={isActive ? 'brand.600' : baseButtonStyles.bg}
                color={isActive ? 'white' : baseButtonStyles.color}
                _hover={isActive ? {} : baseButtonStyles._hover}
              >
                {item.value}
              </IconButton>
            );
          }}
        />

        <PaginationNextTrigger asChild>
          <IconButton aria-label="Next page" {...baseButtonStyles}>
            <HiChevronRight />
          </IconButton>
        </PaginationNextTrigger>
      </ButtonGroup>
    </PaginationRoot>
  );
}

export default PaginationControls;
