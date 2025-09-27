/* eslint-disable @typescript-eslint/no-non-null-asserted-optional-chain */
/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import React, { useEffect } from 'react';

import { Stack, VStack } from '@components';
import { useLazyGetTransactionsQuery } from '@services/endpoints';
import { useAppSelector } from '@store/store';
import Pagination from '@templates/util/pagination';

import FilterComponents from './filter-components';
// import FundWalletDrawer from './fund-wallet-drawer';
// import SendMoneyDrawer from './send-money-drawer';
import TransactionTable from './transaction-table';

interface Props {
  paginate?: boolean;
  limit?: number;
}

const SummaryTable: React.FC<Props> = ({ limit, paginate }) => {
  const [getTransactions, { data, isLoading }] = useLazyGetTransactionsQuery();
  const { merchant } = useAppSelector((state) => state.selectedMerchant);
  const onPageChange = async (page?: number) => {
    if (merchant) {
      await getTransactions({ merchant_id: merchant.merchant_id, page, limit });
    }
  };

  useEffect(() => {
    onPageChange();
  }, [merchant]);

  return (
    <VStack
      flex={1}
      justifyContent="flex-start"
      alignItems="flex-start"
      className="w-full p-4"
      spacing="4"
    >
      <Stack width="full">
        <FilterComponents />
        <Stack flex={1} alignItems="center" justifyContent="center">
          {/* <SendMoneyDrawer />
          <FundWalletDrawer /> */}
          {/* <Link
            href="./payment-links"
            className="px-4 py-1 text-sm w-fit rounded-md border border-gray-900 text-gray-900"
          >
            <FormattedMessage id="payment-links" />
          </Link> */}
        </Stack>
      </Stack>
      <TransactionTable data={data?.data!} isLoading={isLoading} />
      {paginate && data?.data.length !== 0 && (
        <Pagination
          currentPage={data?.meta.page ?? 0}
          onPageChange={onPageChange}
          totalPages={data?.meta.totalPages ?? 0}
        />
      )}
    </VStack>
  );
};

export default SummaryTable;
