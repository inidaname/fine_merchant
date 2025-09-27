"use client";

import React from "react";

import { FormattedDate, FormattedMessage, FormattedNumber } from "react-intl";

import {
  Box,
  Divider,
  DrawerBody,
  HStack,
  Tag,
  TagLabel,
  TagLeftIcon,
  Text,
  VStack,
} from "@components";
import { RiCircleFill, RiGlobalLine } from "@constant/other-icons";

const TransactionDetails: React.FC = () => {
  return (
    <VStack
      as={DrawerBody}
      className="mt-6"
      spacing="3"
      divider={<Divider my="6" />}
      p="6"
    >
      <Box className="w-full space-y-8">
        <HStack
          alignItems="center"
          justifyContent="space-between"
          className="w-full"
        >
          <Box>
            <Text fontWeight="bold" fontSize="md">
              <FormattedNumber
                value={100}
                style="currency"
                currency="ngn"
                currencyDisplay="narrowSymbol"
              />
            </Text>
            <Text fontSize="xs" textTransform="capitalize" fontWeight="light">
              <FormattedMessage id="transaction_amount" />
            </Text>
          </Box>
          <Tag
            size="md"
            py="2"
            px="4"
            rounded="full"
            variant="subtle"
            colorScheme="green"
          >
            <TagLeftIcon boxSize="12px" as={RiCircleFill} />
            <TagLabel>Successful</TagLabel>
          </Tag>
        </HStack>
        <HStack spacing="6" className="w-full">
          <Box flex={1}>
            <Text fontWeight="bold" fontSize="md">
              Finecore
            </Text>
            <Text fontSize="xs" textTransform="capitalize" fontWeight="light">
              <FormattedMessage id="business_name" />
            </Text>
          </Box>
          <Box flex={1}>
            <Text fontWeight="bold" fontSize="md">
              Finecore Checkout Payment
            </Text>
            <Text fontSize="xs" textTransform="capitalize" fontWeight="light">
              <FormattedMessage id="description" />
            </Text>
          </Box>
        </HStack>
      </Box>
      <HStack
        divider={<Divider orientation="vertical" height="16" />}
        alignItems="center"
        justifyContent="space-between"
        height="24"
        className="w-full my-6"
        spacing="4"
      >
        <Box flex={1} className="space-y-2">
          <Text fontWeight="bold" fontSize="sm">
            PRN89827642
          </Text>
          <Text textTransform="capitalize" fontSize="sm" fontWeight="light">
            <FormattedMessage id="transaction_id" />
          </Text>
        </Box>
        <Box flex={1} className="space-y-2">
          <Text fontWeight="bold" fontSize="sm">
            <FormattedDate
              value={new Date()}
              dateStyle="short"
              timeStyle="short"
            />
          </Text>
          <Text textTransform="capitalize" fontSize="sm" fontWeight="light">
            <FormattedMessage id="date" />
          </Text>
        </Box>
        <Box flex={1} className="space-y-2">
          <Text fontWeight="bold" fontSize="sm">
            <FormattedNumber
              value={0}
              style="currency"
              currency="ngn"
              currencyDisplay="narrowSymbol"
            />
          </Text>
          <Text textTransform="capitalize" fontSize="sm" fontWeight="light">
            <FormattedMessage id="transaction_fee" />
          </Text>
        </Box>
        <Box flex={1} className="space-y-2">
          <HStack>
            <RiGlobalLine size="16px" />
            <Text fontWeight="bold" fontSize="sm" as="span">
              Card
            </Text>
          </HStack>
          <Text textTransform="capitalize" fontSize="sm" fontWeight="light">
            <FormattedMessage id="payment_type" />
          </Text>
        </Box>
      </HStack>
      <Box mt="6" className="w-full">
        <Text textTransform="uppercase">
          <FormattedMessage id="customer_details" />
        </Text>
        <Divider />
        <Box className="w-full">
          <HStack className="w-full" p="4">
            <Box flex={1} className="space-y-1">
              <Text fontWeight="bold" fontSize="md">
                Mallam
              </Text>
              <Text fontWeight="light" fontSize="sm">
                <FormattedMessage id="first_name" />
              </Text>
            </Box>
            <Box flex={1} className="space-y-1">
              <Text fontWeight="bold" fontSize="md">
                Sani
              </Text>
              <Text fontWeight="light" fontSize="sm">
                <FormattedMessage id="last_name" />
              </Text>
            </Box>
          </HStack>
          <HStack className="w-full" p="4">
            <Box flex={1} className="space-y-1">
              <Text fontWeight="bold" fontSize="md">
                sd2dg01@hairmail.com
              </Text>
              <Text fontWeight="light" fontSize="sm">
                <FormattedMessage id="email" />
              </Text>
            </Box>
            <Box flex={1} className="space-y-1">
              <Text fontWeight="bold" fontSize="md">
                +234 822 4245 5424
              </Text>
              <Text fontWeight="light" fontSize="sm">
                <FormattedMessage id="phone" />
              </Text>
            </Box>
          </HStack>
        </Box>
      </Box>
    </VStack>
  );
};

export default TransactionDetails;
