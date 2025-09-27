'use client';

import React, { useState } from 'react';

import { FormattedMessage } from 'react-intl';

import { Box, ChakraButton, HStack, Text, VStack } from '@components';
import { RiArrowLeftDownLine, RiArrowRightUpLine } from '@constant/other-icons';

export const runtime = 'edge';

export default function Layout(props: DisputeSettlementLayout) {
  const [state, setState] = useState<keyof DisputeSettlementLayout>('dispute');
  return (
    <VStack width="full" className="space-y-5">
      <Box className="w-full space-y-2 px-2">
        <HStack className="w-full lg:w-1/3 bg-gray-200/70 p-1 rounded-md">
          <ChakraButton
            leftIcon={<RiArrowLeftDownLine size="20px" />}
            colorScheme="none"
            backgroundColor={state !== 'dispute' ? 'none' : 'white'}
            color={state !== 'dispute' ? 'gray.500' : 'blackAlpha.700'}
            shadow={state !== 'dispute' ? 'none' : 'md'}
            onClick={() => state !== 'dispute' && setState('dispute')}
            className="w-1/2"
            variant="ghost"
          >
            <FormattedMessage id="dispute" />
          </ChakraButton>
          <ChakraButton
            rightIcon={<RiArrowRightUpLine size="20px" />}
            colorScheme="none"
            backgroundColor={state !== 'settlement' ? 'none' : 'white'}
            color={state !== 'settlement' ? 'gray.500' : 'blackAlpha.700'}
            shadow={state !== 'settlement' ? 'none' : 'md'}
            onClick={() => state !== 'settlement' && setState('settlement')}
            className="w-1/2"
            variant="ghost"
          >
            <FormattedMessage id="settlement" />
          </ChakraButton>
        </HStack>
        {state === 'dispute' && (
          <Text fontSize="sm" fontWeight="light">
            <FormattedMessage id="dispute_description" />
          </Text>
        )}
        {state === 'settlement' && (
          <Text fontSize="sm" fontWeight="light">
            <FormattedMessage id="settlement_description" />
          </Text>
        )}{' '}
      </Box>
      {props[state]}
    </VStack>
  );
}
