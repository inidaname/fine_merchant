/* eslint-disable @typescript-eslint/no-empty-object-type */
"use client";

import React from "react";

import { FormattedMessage, FormattedNumber } from "react-intl";

import { HStack, SkeletonText, Stack, Text, VStack } from "@components";
import { useGetMerchantWalletQuery } from "@services/endpoints";
import { useAppSelector } from "@store/store";
import FundWalletDrawer from "@templates/payments/fund-wallet-drawer";
// import SendMoneyDrawer from '@templates/payments/send-money-drawer';

interface Props {}

const MerchanAccountDetail: React.FC<Props> = () => {
  const { merchant } = useAppSelector((state) => state.selectedMerchant);
  const { data, isLoading } = useGetMerchantWalletQuery(
    merchant?.merchant_id ?? "",
  );
  return (
    <Stack className="w-full h-auto md:h-52 px-5">
      {
        /* <Box
        flex={1}
        className="min-w-[395px] h-[131px] rounded-md px-4 pb-1 pt-2 bg-gradient-to-tl from-[#41B06E] to-[#0F4953]"
      >
        <Box className="py-1 space-y-0">
          <Text fontSize="xs" color="white" fontWeight="light">
            <FormattedMessage id="account_number" defaultMessage="Account Number" />
          </Text>
          <SkeletonText noOfLines={1} isLoaded={!isLoading}>
            <Text fontSize="md" color="white" fontWeight="bold">
              {data?.data.account_number}
            </Text>
          </SkeletonText>
        </Box>
        <HStack className="w-full">
          <Box flex={1} className="py-1 space-y-0">
            <Text fontSize="xs" color="white" fontWeight="light">
              <FormattedMessage id="bank_name" defaultMessage="Bank Name" />
            </Text>
            <SkeletonText noOfLines={1} isLoaded={!isLoading}>
              <Text fontSize="xs" color="white" fontWeight="bold">
                {data?.data.bank_name}
              </Text>
            </SkeletonText>
          </Box>
          <Box flex={1} className="py-1 space-y-0">
            <Text fontSize="xs" isTruncated color="white" fontWeight="light">
              <FormattedMessage id="account_name" defaultMessage="Account Name" />
            </Text>
            <SkeletonText noOfLines={1} isLoaded={!isLoading}>
              <Text fontSize="xs" isTruncated color="white" fontWeight="bold">
                {data?.data.account_name}
              </Text>
            </SkeletonText>
          </Box>
        </HStack>
      </Box> */
      }
      <VStack
        justifyContent="flex-end"
        alignItems="flex-start"
        spacing="0"
        className="min-w-[295px] h-[131px] rounded-md p-4 bg-gradient-to-tl from-[#FFBE5C] to-[#BC6F10]"
      >
        <Text fontSize="sm" isTruncated color="white" fontWeight="light">
          <FormattedMessage
            id="wallet_balance"
            defaultMessage="Wallet Balance"
          />
        </Text>
        <SkeletonText noOfLines={1} isLoaded={!isLoading}>
          <Text fontSize="2xl" isTruncated color="white" fontWeight="bold">
            <FormattedNumber
              value={data?.data.available_balance ?? 0}
              style="currency"
              currency="ngn"
              currencyDisplay="narrowSymbol"
            />
          </Text>
        </SkeletonText>
      </VStack>
      <HStack
        height="131px"
        justifyContent="flex-end"
        alignItems="flex-end"
        flex={1}
      >
        {/* <SendMoneyDrawer /> */}
        <FundWalletDrawer />
      </HStack>
    </Stack>
  );
};

export default MerchanAccountDetail;
