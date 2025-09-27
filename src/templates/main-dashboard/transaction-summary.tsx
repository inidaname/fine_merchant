import React from 'react';

import { RiExchangeLine } from '@constant/other-icons';
import TotalSummary from '@templates/util/total-summary';

interface Props {
  data: Metrics;
  isLoading: boolean;
}

const TransactionSummary: React.FC<Props> = ({ data, isLoading }) => {
  return (
    <TotalSummary
      listChild={[
        {
          title: 'pay-ins',
          value: data?.total_payins_transactions || 0,
          textColor: '#008000',
          isLoading,
        },
        {
          title: 'pay-outs',
          value: data?.total_payout_transactions || 0,
          textColor: '#FF0000',
          isLoading,
        },
      ]}
      main_details={{ value: data?.total_transactions || 0, title: 'total_transaction', isLoading }}
      Icon={<RiExchangeLine size="28px" className="text-gray-700" />}
      isLoading={isLoading}
    />
  );
};

export default TransactionSummary;
