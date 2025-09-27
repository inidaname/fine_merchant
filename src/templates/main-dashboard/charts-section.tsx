import React from 'react';

import { Box, Stack } from '@components';

import PaymentTypeChart from './payment-type-chart';
import TransactionsChart from './transactions-chart';

interface Props {
  data: Metrics | undefined;
  isLoading: boolean;
}

const Dashboard: React.FC<Props> = ({ data, isLoading }) => {
  return (
    <Stack width="full" spacing={4} align={['unset', 'stretch']} mt={6}>
      <Box width="363px" p="6" className="border border-[#E4E4E7] rounded-md">
        <PaymentTypeChart channels={data?.transactions_by_channel} isLoading={isLoading} />
      </Box>
      <Box flex={1} p="6" className="border border-[#E4E4E7] rounded-md">
        <TransactionsChart data={data} isLoading={isLoading} />
      </Box>
    </Stack>
  );
};

export default Dashboard;
