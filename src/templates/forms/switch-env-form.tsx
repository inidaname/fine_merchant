/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react';

import { useToast } from '@chakra-ui/react';

import { Switch } from '@components';
import { useFormatErrorMessages } from '@hooks';
import { useGetMerchantByIdQuery, useSwitchENVMutation } from '@services/endpoints';
import { setEnvState } from '@store/reducers/switch-live';
import { useAppDispatch, useAppSelector } from '@store/store';

interface Props {
  environment: 'SANDBOX' | 'LIVE' | null;
}

const SwitchENVForm: React.FC<Props> = ({ environment }) => {
  const dispatch = useAppDispatch();
  const { merchant } = useAppSelector((state) => state.selectedMerchant);
  const { data } = useGetMerchantByIdQuery({
    merchant_id: merchant?.merchant_id ?? '',
  });

  const [switchENV, { isLoading }] = useSwitchENVMutation();
  const { showErrorMessages } = useFormatErrorMessages();
  const toast = useToast();

  const handleSwitchENV = async () => {
    const env = data?.data.environment && data?.data.environment === 'LIVE' ? 'SANDBOX' : 'LIVE';
    try {
      await switchENV({ environment: env, merchant_id: merchant?.merchant_id ?? '' }).unwrap();
      dispatch(setEnvState({ environment: env }));
      toast({
        status: 'success',
        position: 'top-right',
        description: 'Environment switched successfully',
      });
    } catch (error) {
      dispatch(setEnvState({ environment }));
      showErrorMessages((error as any)?.data?.message);
    }
  };

  return (
    <Switch
      colorScheme="brand"
      isDisabled={isLoading}
      isChecked={!!(data?.data.environment && data?.data.environment === 'LIVE')}
      onChange={handleSwitchENV}
    />
  );
};

export default SwitchENVForm;
