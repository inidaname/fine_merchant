'use client';

import React from 'react';

import { Button } from '@components';
// import { useDojahWidget } from '@hooks/useDojahwidget';
import { useGetMerchantByIdQuery } from '@services/endpoints';
import { useAppSelector } from '@store/store';
import StartKYBModal from '@templates/business/start-kyb-modal';

const FloatingVerify: React.FC = () => {
  const { merchant } = useAppSelector((state) => state.selectedMerchant);
  const { data } = useGetMerchantByIdQuery({ merchant_id: merchant?.merchant_id ?? '' });
  // const { openWidget, scriptLoaded } = useDojahWidget({ merchant_id: merchant?.merchant_id ?? '' });

  if (data?.data.status === 'Verified') {
    return <></>;
  }

  return (
    <StartKYBModal
      modalId="kyb-modal"
      handleOpen={(onOpen) => (
        <Button
          position="fixed"
          width="fit-content"
          rounded="full"
          backgroundColor="brand.500"
          className="bottom-6 right-6 px-5 py-2 shadow-lg hover:bg-cyan-700 z-50"
          onClick={onOpen}
        >
          Verify business
        </Button>
      )}
    />
  );
};

export default FloatingVerify;
