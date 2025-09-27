'use client';

import React from 'react';

// import { FormattedMessage } from 'react-intl';

import {
  // ChakraInput,
  // FormControl,
  // FormLabel,
  // ChakraSelect as Select,
  Spacer,
  Stack,
} from '@components';

const FilterComponents: React.FC = () => {
  return (
    <Stack flex={1.5} alignItems="flex-start" justifyContent="flex-start" p="2">
      {/* <FormControl className="flex-1">
        <FormLabel htmlFor="date">
          <FormattedMessage id="transaction_date" />
        </FormLabel>
        <ChakraInput type="date" id="date" name="date" />
      </FormControl>
      <FormControl className="flex-1">
        <FormLabel htmlFor="status">
          <FormattedMessage id="status" />
        </FormLabel>
        <Select name="status" id="status"></Select>
      </FormControl> */}
      <Spacer flex={1} />
    </Stack>
  );
};

export default FilterComponents;
