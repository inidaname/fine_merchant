/* eslint-disable @typescript-eslint/no-non-null-asserted-optional-chain */
/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import React, { useEffect } from 'react';

import { Stack } from '@components';
import { useLazyGetDashboardMetricsQuery } from '@services/endpoints';
import { useAppSelector } from '@store/store';

import PaymentsSummary from './payments-summary';
import TransactionSummary from './transaction-summary';

interface Props {
  id?: string;
}

const PaymentsTopSummary: React.FC<Props> = () => {
  const { merchant } = useAppSelector((state) => state.selectedMerchant);
  const [getMetric, { isLoading, data }] = useLazyGetDashboardMetricsQuery();

  useEffect(() => {
    const metricFunction = async () => {
      if (merchant) {
        await getMetric({ merchant_id: merchant.merchant_id }).unwrap();
      }
    };

    metricFunction();

    return () => {
      if (merchant) {
        getMetric({ merchant_id: merchant.merchant_id }).unsubscribe();
      }
    };
  }, [merchant]);

  return (
    <Stack
      width="full"
      justifyContent="flex-start"
      alignItems="flex-start"
      height={['auto', '166px']}
      spacing="3"
    >
      <TransactionSummary isLoading={isLoading} data={data?.data!} />
      <PaymentsSummary data={data?.data!} isLoading={isLoading} />
    </Stack>
  );
};

export default PaymentsTopSummary;
