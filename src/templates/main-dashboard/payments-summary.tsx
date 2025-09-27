import React from 'react';

import { RiBankCardLine } from '@constant/other-icons';
import TotalSummary from '@templates/util/total-summary';

interface Props {
  data: Metrics;
  isLoading: boolean;
}

const PaymentsSummary: React.FC<Props> = ({ data, isLoading }) => {
  return (
    <TotalSummary
      listChild={[
        {
          title: 'successful',
          value: data?.total_successful_payment || 0,
          textColor: '#008000',
          type: 'currency',
          isLoading: isLoading,
        },
        {
          title: 'failed_transactions',
          value: data?.total_failed_payment || 0,
          textColor: '#FF0000',
          type: 'currency',
          isLoading: isLoading,
        },
      ]}
      main_details={{
        value: data?.total_payments || 0,
        title: 'payments',
        type: 'currency',
        isLoading: isLoading,
      }}
      Icon={<RiBankCardLine size="28px" className="text-gray-600" />}
      isLoading={isLoading}
    />
  );
};

export default PaymentsSummary;
