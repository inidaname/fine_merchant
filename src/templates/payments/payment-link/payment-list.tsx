"use client";

import React from "react";

import { FormattedMessage } from "react-intl";

import { Alert, AlertIcon, Divider, HStack, Text, VStack } from "@components";

import CreatePaylinkDrawer from "./create-paylink-drawer";
// import EmptyPayLinks from "./empty-paylinks";
import PaymentListTable from "./payment-list-table";

const PaymentList: React.FC = () => {
  return (
    <VStack className="w-full" spacing="6" minBlockSize="xl">
      <HStack
        className="w-full"
        alignItems="center"
        justifyContent="space-between"
      >
        <Text textTransform="uppercase">
          <FormattedMessage id="payment_link" />
        </Text>
        <CreatePaylinkDrawer />
      </HStack>
      <Alert
        status="info"
        rounded="md"
        py="6"
        px="4"
        colorScheme="green"
        bgColor="#41B06E1A"
      >
        <AlertIcon />
        <FormattedMessage id="payment_link_info" />
      </Alert>
      <Divider />
      {/* <EmptyPayLinks /> */}
      <PaymentListTable />
    </VStack>
  );
};

export default PaymentList;
