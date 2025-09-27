'use client';

import React, { useCallback } from 'react';

import { FormattedMessage } from 'react-intl';

import { Button } from '@components';
// import { useRouter } from "@hooks";
import { useGetMerchantsQuery } from '@services/endpoints';
import { setSelectedMerchant } from '@store/reducers/set-merchant-slice';
import { setEnvState } from '@store/reducers/switch-live';
import { useAppDispatch, useAppSelector } from '@store/store';

interface Props {
  onClose: () => void;
}

const SwitchLiveAction: React.FC<Props> = ({ onClose }) => {
  const { data, isLoading } = useGetMerchantsQuery();
  const { liveMerchant } = useAppSelector((state) => state.selectedMerchant);
  const dispatch = useAppDispatch();
  // const router = useRouter();

  const handleGoLive = useCallback(() => {
    if (!data?.data || data?.data.length <= 0) {
      dispatch(setEnvState({ environment: null }));
      onClose();
      // Route to create new merchant
      return false;
    }
    if (liveMerchant) {
      dispatch(setSelectedMerchant({ merchant: liveMerchant, liveMerchant: null }));
      dispatch(setEnvState({ environment: 'LIVE' }));
      onClose();
      // Route to stats page
      return true;
    }

    if (data) {
      dispatch(setSelectedMerchant({ merchant: data.data[0] }));
      dispatch(setEnvState({ environment: 'LIVE' }));
      onClose();
      // Route to stats page
      return true;
    }
    dispatch(setEnvState({ environment: null }));
    onClose();
    return false;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, liveMerchant]);

  return (
    <Button
      onClick={handleGoLive}
      size="sm"
      fontWeight="light"
      isLoading={isLoading}
      width="fit-content"
    >
      <FormattedMessage id="get_started" />
    </Button>
  );
};

export default SwitchLiveAction;
