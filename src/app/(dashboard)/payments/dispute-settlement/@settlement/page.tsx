'use client';

import React from 'react';

import { NextPage } from 'next';
import Image from 'next/image';
import { FormattedMessage, FormattedNumber } from 'react-intl';

import {
  Box,
  Button,
  Center,
  ChakraInput,
  ChakraSelect,
  Divider,
  FormLabel,
  HStack,
  Spacer,
  Text,
  VStack,
} from '@components';
import { SearchBox } from '@components/forms';

export const runtime = 'edge';

const Page: NextPage = () => {
  return (
    <VStack
      width="full"
      p="4"
      spacing="5"
      justifyContent="flex-start"
      alignItems="flex-start"
      className="min-h-screen"
    >
      <HStack width="full" alignItems="flex-end" justifyContent="space-between">
        <HStack
          height="124px"
          width="md"
          divider={<Divider orientation="vertical" height="full" />}
          className="border"
          spacing="4"
          p="4"
        >
          <Box width="160px" height="full" className="space-y-3">
            <Text fontWeight="medium" color="brand.900">
              <FormattedMessage id="managers" />
            </Text>
            <Text>
              <FormattedNumber value={3} />
            </Text>
          </Box>
          <Box className="space-y-1">
            <Text fontWeight="light" fontSize="xs">
              Operation Managers
            </Text>
            <Text>2</Text>
            <Text fontWeight="light" fontSize="xs">
              Developers
            </Text>
            <Text>2</Text>
          </Box>
        </HStack>
        <Button width="fit-content">Configure Settlement</Button>
      </HStack>

      <VStack width="full" flex={1}>
        <HStack width="full" justifyContent="space-between">
          <Box flex={1}>
            <FormLabel htmlFor="search">Search</FormLabel>
            <SearchBox id="search" />
          </Box>
          <Spacer flex={1} />
          <HStack flex={3}>
            <Box flex={1}>
              <FormLabel>Status</FormLabel>
              <ChakraSelect></ChakraSelect>
            </Box>
            <Box flex={1}>
              <FormLabel>Payment Type</FormLabel>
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

export default Page;
