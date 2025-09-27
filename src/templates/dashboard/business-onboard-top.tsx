"use client";

import React from "react";

import { FormattedMessage } from "react-intl";

import { Box, Heading, Text } from "@components";

const BusinessOnBoardTop: React.FC = () => {
  return (
    <Box className="w-full space-y-1">
      <Heading fontSize="lg">
        <FormattedMessage id="business_onboarding" />
      </Heading>
      <Text fontSize="sm">
        <FormattedMessage id="onboarding_instruction" />
      </Text>
    </Box>
  );
};

export default BusinessOnBoardTop;
