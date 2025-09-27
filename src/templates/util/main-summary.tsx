"use client";

import React, { memo } from "react";

import { FormattedMessage, FormattedNumber } from "react-intl";

import { SkeletonText, Text, VStack } from "@components";

interface Props {
  title?: string;
  value: number;
  Icon?: React.ReactNode;
  isLoading?: boolean;
  type?: "currency" | null;
}

const MainSummary: React.FC<Props> = (
  { title, value, Icon, isLoading, type },
) => {
  return (
    <VStack
      alignItems="flex-start"
      justifyContent="center"
      className="h-full space-y-2 w-[105px] md:w-[160px]"
    >
      {Icon}
      <Text fontSize="xs" color="brand.800" textTransform="uppercase">
        <FormattedMessage id={title} />
      </Text>
      <SkeletonText noOfLines={1} isLoaded={!isLoading}>
        <Text
          fontSize="large"
          fontWeight="bolder"
          color="gray.700"
          lineHeight="30px"
        >
          {type && type === "currency"
            ? (
              <FormattedNumber
                value={value}
                style={type}
                currency="ngn"
                currencyDisplay="narrowSymbol"
              />
            )
            : <FormattedNumber value={value} />}
        </Text>
      </SkeletonText>
    </VStack>
  );
};

export default memo(MainSummary);
