'use client';

import React, { useMemo } from 'react';

import { FormattedMessage, FormattedNumber } from 'react-intl';

import { Box, HStack, Progress, Text, VStack } from '@components';
import { getSumPercentage } from '@helper/sum_percentage';

const paymentData = [
  { color: 'green' },
  { color: 'orange' },
  { color: 'gray' },
  { color: 'brand' },
];

interface Props {
  isLoading: boolean;
  channels: TransactionsChannel | undefined;
}

const PaymentTypeList: React.FC<Props> = ({ isLoading, channels }) => {
  const chartsList = useMemo(() => {
    const sum = getSumPercentage(channels!);
    return sum?.percentages.map((item, i) => (
      <Box className="space-y-2 py-1" key={paymentData[i].color}>
        <HStack justify="space-between">
          <Text className="text-gray-800" fontSize="small">
            <FormattedMessage id={item.channel} />
          </Text>
          <Text className="text-gray-800" fontSize="small">
            <FormattedNumber value={item.value} />
          </Text>
        </HStack>
        <Progress
          colorScheme={paymentData[i].color}
          isAnimated={isLoading}
          size="xs"
          value={+item.percentage}
        />
      </Box>
    ));
  }, [channels, isLoading]);
  return (
    <VStack spacing={4} align="stretch">
      <Text fontSize="sm" className="text-gray-800" fontWeight="bold">
        <FormattedMessage id="payment_type" />
      </Text>
      {chartsList}
    </VStack>
  );
};

export default PaymentTypeList;
