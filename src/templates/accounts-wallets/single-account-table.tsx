'use client';

import React from 'react';

import { Box, Divider, HStack, Text, VStack } from '@components';
import { useAppSelector } from '@store/store';
import TableDisplay from '@templates/util/table-display';

interface Props {
  client_id: string;
}

const SingleAccountTable: React.FC<Props> = ({ client_id }) => {
  const { merchant } = useAppSelector((state) => state.selectedMerchant);

  console.log('merchant', merchant);
  console.log('client_id', client_id);

  return (
    <VStack width="full" alignItems="flex-start" justifyContent="flex-start" spacing="4">
      <Box mt="4">
        <Text fontWeight="bold" fontSize="md">
          Transaction History
        </Text>
        <Text fontWeight="light" fontSize="sm">
          Recent transactions
        </Text>
      </Box>
      <Divider />
      <HStack width="full"></HStack>
      <TableDisplay headers={[' ', 'date', 'type', 'reference', 'amount', 'status', 'action']} />
    </VStack>
  );
};

export default SingleAccountTable;
