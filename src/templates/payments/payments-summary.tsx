import React from 'react';

import { RiBankCardLine } from '@constant/other-icons';
import TotalSummary from '@templates/util/total-summary';

interface Props {
  id?: string;
  isLoading: boolean;
  data: Metrics;
}

const PaymentsSummary: React.FC<Props> = ({ isLoading, data }) => {
  return (
    <TotalSummary
      listChild={[
        [
          {
            title: 'payin_amount',
            value: data?.total_payins_amount || 0,
            textColor: '#008000',
            type: 'currency',
          },
          {
            title: 'payout_amount',
            value: data?.total_payout_amount || 0,
            textColor: '#FF0000',
            type: 'currency',
          },
        ],
        [
          {
            title: 'successful',
            value: data?.total_successful_payment || 0,
            textColor: '#008000',
          },
          {
            title: 'failed_transactions',
            value: data?.total_failed_payment || 0,
            textColor: '#FF0000',
          },
        ],
      ]}
      main_details={{
        value: data?.total_payments || 0,
        title: 'transaction-amount',
        type: 'currency',
      }}
      Icon={<RiBankCardLine size="28px" className="text-gray-600" />}
      isLoading={isLoading}
      isArray
    />
  );
};

export default PaymentsSummary;
