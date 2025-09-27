/* eslint-disable @typescript-eslint/no-non-null-asserted-optional-chain */
'use client';

import React, { useEffect } from 'react';

import { useMediaQuery } from '@chakra-ui/react';

import { useLazyGetDashboardMetricsQuery } from '@services/endpoints';
import { useAppSelector } from '@store/store';
import BelowComponent from '@templates/main-dashboard/below-component';
import ChartsSection from '@templates/main-dashboard/charts-section';
// import EmptyBusiness from '@templates/main-dashboard/empty-business';
import TopSummary from '@templates/main-dashboard/top-summary';

const DashboardContent: React.FC = () => {
  const { merchant } = useAppSelector((state) => state.selectedMerchant);
  const [getMetrics, { data, isUninitialized, isLoading }] = useLazyGetDashboardMetricsQuery();
  const [isMobile] = useMediaQuery('(max-width: 768px)');

  useEffect(() => {
    const metricsTrigger = async () => {
      if (merchant && isUninitialized) {
        await getMetrics({ merchant_id: merchant.merchant_id }).unwrap();
      }
    };

    metricsTrigger();

    return () => {
      if (merchant) {
        getMetrics({ merchant_id: merchant?.merchant_id! }).unsubscribe();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [merchant]);

  // if (merchant === null) return <EmptyBusiness />;

  return (
    <>
      <TopSummary data={data?.data} isLoading={isLoading} />
      {!isMobile && (
        <>
          <ChartsSection data={data?.data} isLoading={isLoading} />
          <BelowComponent />
        </>
      )}
    </>
  );
};

export default DashboardContent;
