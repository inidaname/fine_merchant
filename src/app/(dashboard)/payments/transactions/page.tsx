'use client';

import React from 'react';

import { VStack } from '@components';
import PaymentsTopSummary from '@templates/payments/payments-top-summary';
import SummaryTable from '@templates/payments/summary-table';

export const runtime = 'edge';

export default function Payments() {
  return (
    <VStack spacing="6" justifyContent="flex-start" alignItems="start" className="w-full" flex={1}>
      <PaymentsTopSummary />
      <SummaryTable paginate />
    </VStack>
  );
}
