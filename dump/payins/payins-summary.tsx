import React from 'react';

import { RiBankCardLine } from '@constant/other-icons';
import TotalSummary from '@templates/util/total-summary';

interface Props {
  id?: string;
  isLoading: boolean;
}

const PayinsSummary: React.FC<Props> = ({ isLoading }) => {
  return (
    <TotalSummary
      listChild={[
        [
          {
            title: 'successful',
            value: 124480,
            textColor: '#008000',
            type: 'currency',
          },
          {
            title: 'failed_transactions',
            value: 520,
            textColor: '#FF0000',
            type: 'currency',
          },
        ],
        [
          {
            title: 'successful',
            value: 124480,
            textColor: '#008000',
            type: 'currency',
          },
          {
            title: 'failed_transactions',
            value: 520,
            textColor: '#FF0000',
            type: 'currency',
          },
        ],
      ]}
      main_details={{
        value: 125000,
        title: 'transaction-amount',
        type: 'currency',
      }}
      Icon={<RiBankCardLine size="28px" className="text-gray-600" />}
      isLoading={isLoading}
      isArray
    />
  );
};

export default PayinsSummary;
