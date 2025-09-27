'use client';

import React, { memo } from 'react';

import { Box, Center } from '@components';
import { useGetAccountsQuery } from '@services/endpoints';
import { useAppSelector } from '@store/store';

import WalletTable from './account-wallet-table';

const WalletList: React.FC = () => {
  const { merchant } = useAppSelector((state) => state.selectedMerchant);
  const { data, isLoading } = useGetAccountsQuery({
    merchant_id: merchant?.merchant_id ?? '',
    type: 'WALLET',
  });

  if (!data?.data.length) {
    return (
      <Center className="w-full mt-6 flex-1">No Wallet created yet, Start by creating one</Center>
    );
  }
  return (
    <Box className="w-full mt-6">
      <WalletTable data={data?.data} isLoading={isLoading} />
    </Box>
  );
};

export default memo(WalletList);
