"use client";

import React from "react";

import { FormattedMessage } from "react-intl";

import { Center, Text } from "@components";

import CreatePaylinkDrawer from "./create-paylink-drawer";

const EmptyPayLinks: React.FC = () => {
  return (
    <Center className="w-full bg-[#F8F7F7] flex-1">
      <Center flexDir="column" className="space-y-4" width="md">
        <Text textTransform="capitalize" fontWeight="medium">
          <FormattedMessage id="no_payment_link" />
        </Text>
        <Text textAlign="center" fontWeight="light" fontSize="medium">
          <FormattedMessage id="empty_payment_link" />
        </Text>
        <CreatePaylinkDrawer />
      </Center>
    </Center>
  );
};

export default EmptyPayLinks;
