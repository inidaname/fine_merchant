"use client";

import React, { useMemo } from "react";

import { FormattedNumber } from "react-intl";

import { Center, Skeleton, Td, Tr } from "@components";
import EmptyActivity from "@components/util/empty-activity";
import { RiArrowLeftDownLine, RiArrowRightUpLine } from "@constant/other-icons";
import StatusDisplay from "@templates/util/status-display";
import TableDisplay from "@templates/util/table-display";

interface Props {
  data: Transactions[];
  isLoading: boolean;
}

const TransactionTable: React.FC<Props> = ({ data, isLoading }) => {
  const listTransactions = useMemo(
    () =>
      data?.map((transaction) => (
        <Tr key={transaction.id}>
          <Td borderRight="1px solid" borderColor="gray.200">
            {transaction.type === "CREDIT"
              ? (
                <RiArrowLeftDownLine
                  size={24}
                  color="#41B06E"
                  className="p-1 h-8 w-8 rounded-full bg-[#E5FFE4]"
                />
              )
              : (
                <RiArrowRightUpLine
                  size={24}
                  color="#FB3748"
                  className="p-1 h-8 w-8 rounded-full bg-[#FFEFEF]"
                />
              )}
          </Td>
          <Td
            borderRight="1px solid"
            fontSize="sm"
            maxWidth="20px"
            isTruncated
            borderColor="gray.200"
          >
            {transaction.type === "CREDIT"
              ? transaction.sender_name
              : transaction.receiver_name}
          </Td>
          <Td
            borderRight="1px solid"
            maxWidth="20px"
            fontSize="sm"
            borderColor="gray.200"
            isTruncated
          >
            {transaction.reference}
          </Td>
          <Td
            borderRight="1px solid"
            width="sm"
            fontSize="sm"
            borderColor="gray.200"
            isTruncated
          >
            <FormattedNumber
              value={transaction.amount}
              style="currency"
              currency="ngn"
              currencyDisplay="narrowSymbol"
            />
          </Td>
          <Td
            borderRight="1px solid"
            width="sm"
            fontSize="sm"
            borderColor="gray.200"
            isTruncated
          >
            {transaction.type}
          </Td>
          <Td
            borderRight="1px solid"
            width="sm"
            fontSize="sm"
            borderColor="gray.200"
            isTruncated
          >
            <StatusDisplay
              status={transaction.status as
                | "verified"
                | "rejected"
                | "pending"
                | "in_review"}
            />
          </Td>
          <Td fontSize="sm"></Td>
        </Tr>
      )),
    [data],
  );

  if (isLoading) {
    return (
      <TableDisplay
        className="border w-full"
        headers={[
          " ",
          "name",
          "transaction_id",
          "amount",
          "payment_type",
          "status",
          "actions",
        ]}
      >
        {[...Array(5)].map((_, index) => (
          <Tr key={index}>
            <Td maxWidth="20px">
              <Skeleton height="24px" borderRadius="50%" />
            </Td>
            <Td maxWidth="20px">
              <Skeleton height="16px" />
            </Td>
            <Td maxWidth="20px">
              <Skeleton height="16px" />
            </Td>
            <Td maxWidth="20px">
              <Skeleton height="16px" />
            </Td>
            <Td maxWidth="20px">
              <Skeleton height="16px" />
            </Td>
            <Td maxWidth="20px">
              <Skeleton height="16px" />
            </Td>
            <Td maxWidth="20px">
              <Skeleton height="16px" />
            </Td>
          </Tr>
        ))}
      </TableDisplay>
    );
  }

  if (!listTransactions || listTransactions.length === 0) {
    return (
      <Center flex={1} className="w-full">
        <EmptyActivity />
      </Center>
    );
  }

  return (
    <>
      <TableDisplay
        className="border w-full"
        headers={[
          " ",
          "name",
          "transaction_id",
          "amount",
          "payment_type",
          "status",
          "actions",
        ]}
      >
        {listTransactions}
      </TableDisplay>
    </>
  );
};

export default TransactionTable;
