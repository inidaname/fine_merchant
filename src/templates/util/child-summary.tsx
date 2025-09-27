'use client';

import React from 'react';

import { FormattedMessage, FormattedNumber } from 'react-intl';

import { Box, SkeletonText, Text } from '@components';

type Props = ListChildProps;

const ChildSummary: React.FC<Props> = ({
  value,
  title,
  textColor = 'gray.700',
  isLoading,
  type,
}) => {
  return (
    <Box className="space-y-1 w-auto">
      <Text fontSize="12px" color="#71717A" fontWeight="300">
        <FormattedMessage id={title} />
      </Text>
      <SkeletonText isLoaded={!isLoading} noOfLines={1}>
        <Text fontSize="18px" fontWeight="bolder" lineHeight="18px" textColor={textColor}>
          {type && type === 'currency' ? (
            <FormattedNumber
              value={value}
              style={type}
              currency="ngn"
              currencyDisplay="narrowSymbol"
            />
          ) : (
            <FormattedNumber value={value} />
          )}
        </Text>
      </SkeletonText>
    </Box>
  );
};

export default ChildSummary;
