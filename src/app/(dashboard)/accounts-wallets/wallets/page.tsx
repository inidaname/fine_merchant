import React from 'react';

import { Divider, HStack, VStack } from '@components';
import CreateWalletModal from '@templates/accounts-wallets/create-wallets-modal';
import TopAccountMetrics from '@templates/accounts-wallets/top-account-metrics';
import WalletList from '@templates/accounts-wallets/wallet-list';
import TopSectionLayout from '@templates/util/top-section-layout';

export const runtime = 'edge';

export default function Wallets() {
  return (
    <VStack spacing="6" justifyContent="flex-start" alignItems="start" className="w-full" flex={1}>
      <TopSectionLayout heading="wallets" subHeading="manage_wallets" />
      <Divider className="w-full" />
      <TopAccountMetrics />
      <HStack height="16" width="full" justifyContent="space-between">
        <HStack flex={1}>{/* TODO: add filter component */}</HStack>
        <CreateWalletModal />
      </HStack>
      <WalletList />
    </VStack>
  );
}
