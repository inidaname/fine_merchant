"use client";

import React from "react";

import Image from "next/image";
import { FormattedMessage } from "react-intl";

import { Text, VStack } from "@components";

const EmptyActivity: React.FC = () => (
  <VStack
    justifyContent="center"
    maxWidth="207px"
    flex={1}
    width="full"
    spacing="10px"
  >
    <Image
      src="/assets/project.svg"
      alt="Empty Icon"
      width={200}
      height={200}
    />
    <Text
      fontWeight="bold"
      textAlign="center"
      className="text-gray-700"
      fontSize="sm"
    >
      <FormattedMessage id="no_activity" />
    </Text>
    <Text textAlign="center" className="text-gray-700" fontSize="xs">
      <FormattedMessage id="all_recent_activity" />
    </Text>
  </VStack>
);

export default EmptyActivity;
