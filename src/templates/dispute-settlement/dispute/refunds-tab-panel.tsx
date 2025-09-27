'use client';

import React from 'react';

import Image from 'next/image';
import { FormattedMessage } from 'react-intl';

import {
  Box,
  Center,
  ChakraInput,
  ChakraSelect,
  FormLabel,
  HStack,
  Spacer,
  Text,
  VStack,
} from '@components';
import { SearchBox } from '@components/forms';

import RefundDrawer from './refund-drawer';

const RefundsTabPanel: React.FC = () => {
  return (
    <VStack width="full" spacing="10" flex={1}>
      <HStack alignItems="flex-end" justifyContent="flex-start" width="full">
        <Text fontWeight="light" fontSize="sm" flex={1}>
          <FormattedMessage id="refunds_description" values={{ b: (chunks) => <b>{chunks}</b> }} />
        </Text>
        <RefundDrawer />
      </HStack>
      <VStack width="full" flex={1}>
        <HStack width="full" justifyContent="space-between">
          <Box flex={1}>
            <FormLabel htmlFor="search">Search</FormLabel>
            <SearchBox id="search" />
          </Box>
          <Spacer flex={1} />
          <HStack flex={2}>
            <Box flex={1}>
              <FormLabel>Status</FormLabel>
              <ChakraSelect></ChakraSelect>
            </Box>
            <Box flex={1}>
              <FormLabel>Transaction Date</FormLabel>
              <ChakraInput type="date" />
            </Box>
          </HStack>
        </HStack>
        <Center flexDirection="column" width="full" className="border" flex={1}>
          <Image src="/assets/project.svg" alt="Empty Icon" width={84} height={84} />
          <Text fontSize="sm" fontWeight="bold" textAlign="center">
            No refunds history
          </Text>
          <Text fontSize="sm" textAlign="center">
            Your refunds activities will how here
          </Text>
        </Center>
      </VStack>
    </VStack>
  );
};

export default RefundsTabPanel;
