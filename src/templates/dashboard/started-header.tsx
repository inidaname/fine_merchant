"use client";

import React from "react";

import { FormattedMessage } from "react-intl";

import { Box, Heading, Text } from "@components";

const StartedHeader: React.FC = () => {
  return (
    <Box>
      <Heading fontSize="xl">
        <FormattedMessage id="let_get_start" />
      </Heading>
      <Text fontSize="sm">
        <FormattedMessage id="select_business_to_start" />
      </Text>
    </Box>
  );
};

export default StartedHeader;
