'use client';

import React, { memo } from 'react';

import { Box, Center } from '@components';
import { useGetAccountsQuery } from '@services/endpoints';
import { useAppSelector } from '@store/store';

import AccountTable from './account-wallet-table';

const AccountList: React.FC = () => {
  const { merchant } = useAppSelector((state) => state.selectedMerchant);
  const { data, isLoading } = useGetAccountsQuery({
    merchant_id: merchant?.merchant_id ?? '',
    type: 'ACCOUNT',
  });

  if (!data?.data.length) {
    return (
      <Center className="w-full mt-6 flex-1">No Account created yet, Start by creating one</Center>
    );
  }

  return (
    <Box className="w-full mt-6">
      <AccountTable data={data?.data} isLoading={isLoading} />
    </Box>
  );
};

export default memo(AccountList);
