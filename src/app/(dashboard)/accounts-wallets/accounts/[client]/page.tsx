import React from 'react';

import { NextPage } from 'next';

import { VStack } from '@components';
// import SingleAccountTable from '@templates/accounts-wallets/single-account-table';
import SingleDisplay from '@templates/accounts-wallets/single-display';
import Back from '@templates/util/back-btn';

const Page: NextPage<{ params: { client: string } }> = ({ params }) => {
  return (
    <VStack className="w-full" justifyContent="flex-start" spacing="8" alignItems="flex-start">
      <Back />
      <SingleDisplay client_id={params.client} />
      {/* <SingleAccountTable client_id={params.client} /> */}
    </VStack>
  );
};

export default Page;
