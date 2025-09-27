import React from 'react';

import { Divider, HStack, VStack } from '@components';
import AccountList from '@templates/accounts-wallets/account-list';
import CreateAccountModal from '@templates/accounts-wallets/create-account-modal';
import TopAccountMetrics from '@templates/accounts-wallets/top-account-metrics';
import TopSectionLayout from '@templates/util/top-section-layout';

export const runtime = 'edge';

export default function Overview() {
  return (
    <VStack spacing="6" justifyContent="flex-start" alignItems="start" className="w-full" flex={1}>
      <TopSectionLayout heading="accounts_wallets" subHeading="manage_accounts" />
      <Divider className="w-full" />
      <TopAccountMetrics />
      <HStack height="16" width="full" justifyContent="space-between">
        <HStack flex={1}>{/* TODO: add filter component */}</HStack>
        <CreateAccountModal />
      </HStack>
      <AccountList />
    </VStack>
  );
}
