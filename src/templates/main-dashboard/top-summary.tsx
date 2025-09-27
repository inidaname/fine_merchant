import React from 'react';

import { Stack } from '@components';

import PaymentsSummary from './payments-summary';
import TransactionSummary from './transaction-summary';

interface Props {
  data: Metrics | undefined;
  isLoading: boolean;
}

const TopSummary: React.FC<Props> = ({ data, isLoading }) => {
  return (
    <Stack width={['full', '745px']} height={['auto', '166px']} spacing="4">
      <TransactionSummary isLoading={isLoading} data={data!} />
      <PaymentsSummary data={data!} isLoading={isLoading} />
    </Stack>
  );
};

export default TopSummary;
