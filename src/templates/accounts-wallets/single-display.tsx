'use client';

import React from 'react';

import { FormattedDate, FormattedNumber } from 'react-intl';

import { Box, Divider, HStack, Stack, Tag, TagLabel, Text } from '@components';
import { useGetSingleAcctWalletQuery } from '@services/endpoints';
import { useAppSelector } from '@store/store';

interface Props {
  client_id: string;
}

const SingleDisplay: React.FC<Props> = ({ client_id }) => {
  // const pathname = usePathname();
  const { merchant } = useAppSelector((state) => state.selectedMerchant);

  const { data } = useGetSingleAcctWalletQuery({
    account_id: client_id,
    merchant_id: merchant?.merchant_id ?? '',
  });

  return (
    <>
      <Stack
        justifyContent="space-between"
        className="w-full"
        alignItems="center"
        height="86px"
        px="5"
        py="1"
      >
        <Box className="space-y-2">
          <Text fontWeight="bold" fontSize="xl">
            {data?.data?.account_name}&apos;s Wallet
          </Text>
          <Tag size="md" py="2" px="4" rounded="full" variant="subtle" colorScheme="green">
            <TagLabel fontWeight="bold">{data?.data?.status}</TagLabel>
          </Tag>
        </Box>
        {/* <ButtonGroup alignSelf="flex-end" width="fit-content">
          <Button variant="outline" width="fit-content" backgroundColor="unset">
            Freeze Wallet
          </Button>
          <Button width="fit-content">Contact Customer</Button>
        </ButtonGroup> */}
      </Stack>
      <Divider />
      <Stack className="md:min-h-[309px] w-full">
        <Box p="4" flex="1" className="space-y-5 border rounded-md">
          <Box className="space-y-0">
            <Text fontWeight="bold" fontSize="2xl">
              Balance Details
            </Text>
            <Text color="blackAlpha.700" fontWeight="medium">
              Current wallet balance and status
            </Text>
          </Box>
          <Box>
            <Text mb="2" fontWeight="bold" fontSize="3xl">
              <FormattedNumber
                style="currency"
                value={data?.data?.available_balance ?? 0}
                currencySign="accounting"
                currency="ngn"
                currencyDisplay="narrowSymbol"
                // maximumSignificantDigits={2}
                maximumFractionDigits={2}
                // notation="compact"
              />
            </Text>
            <HStack spacing="6" mb={4}>
              <Box>
                <Text fontWeight="light" color="blackAlpha.600">
                  Status
                </Text>
                <Text fontWeight="bold">{data?.data?.status}</Text>
              </Box>
              <Box>
                <Text fontWeight="light" color="blackAlpha.600">
                  Last Transaction
                </Text>
                <Text fontWeight="bold">
                  <FormattedDate value={data?.data?.updated_at} />
                </Text>
              </Box>
              <Box>
                <Text fontWeight="light" color="blackAlpha.600">
                  Transaction Count
                </Text>
                <Text fontWeight="bold">
                  {/* TODO: get the right value */}
                  <FormattedNumber value={0} />
                </Text>
              </Box>
            </HStack>
            <Divider />
            <HStack mt="4" width="full" justifyContent="flex-end" alignItems="flex-end">
              {/* <Button variant="outline" backgroundColor="unset" width="fit-content">
                Add Funds
              </Button>
              <Button variant="outline" backgroundColor="unset" width="fit-content">
                Withdraw
              </Button> */}
            </HStack>
          </Box>
        </Box>
        <Box p="4" width="402px" className="space-y-3 border rounded-md">
          <Box className="space-y-0">
            <Text fontWeight="bold" fontSize="2xl">
              Customer Information
            </Text>
            <Text color="blackAlpha.700" fontWeight="medium">
              Wallet owner details
            </Text>
          </Box>
          <Box>
            <Text>Account Name</Text>
            <Text fontWeight="bold">{data?.data?.account_name}</Text>
          </Box>
          <Box>
            <Text>Bank Name</Text>
            <Text fontWeight="bold">{data?.data.bank_name}</Text>
          </Box>
          <Box>
            <Text>Account Number</Text>
            <Text fontWeight="bold">{data?.data.account_number}</Text>
          </Box>
          <Box>
            <Text>Created On</Text>
            <Text fontWeight="bold">
              <FormattedDate value={data?.data?.created_at} />
            </Text>
          </Box>
        </Box>
      </Stack>
    </>
  );
};

export default SingleDisplay;
