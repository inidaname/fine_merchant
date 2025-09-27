"use client";

import React from "react";

import { FormattedMessage } from "react-intl";

import { Box, Heading, Text } from "@components";

interface Props {
  heading: string;
  subHeading?: string;
}

const TopSectionLayout: React.FC<Props> = ({ heading, subHeading }) => {
  return (
    <Box className="w-full space-y-1">
      <Heading fontSize="lg">
        <FormattedMessage id={heading} />
      </Heading>
      {subHeading && (
        <Text fontSize="sm">
          <FormattedMessage id={subHeading} />
        </Text>
      )}
    </Box>
  );
};

export default TopSectionLayout;
