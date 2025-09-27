"use client";

import React from "react";

import { FormattedDate, FormattedNumber } from "react-intl";

import { HStack, ChakraSelect as Select, Td, Tr, VStack } from "@components";
import TableDisplay from "@templates/util/table-display";

import PaylinkDrawer from "./paylink-drawer";

const PaymentListTable: React.FC = () => {
  return (
    <VStack className="w-full" spacing="6">
      <TableDisplay
        className="border"
        headers={[
          " ",
          "title",
          "description",
          "amount",
          "date_created",
          "actions",
        ]}
      >
        <Tr>
          <Td className="border-r"></Td>
          <Td className="border-r">PayLink 01</Td>
          <Td className="border-r">Strictly for lhymbu </Td>
          <Td className="border-r">
            <FormattedNumber
              value={80000}
              style="currency"
              currency="NGN"
              currencyDisplay="symbol"
            />
          </Td>
          <Td className="border-r">
            <FormattedDate value={new Date()} dateStyle="medium" />
          </Td>
          <Td>
            <PaylinkDrawer />
          </Td>
        </Tr>
      </TableDisplay>
      <HStack className="w-full">
        <Select width="2xs"></Select>
      </HStack>
    </VStack>
  );
};

export default PaymentListTable;
