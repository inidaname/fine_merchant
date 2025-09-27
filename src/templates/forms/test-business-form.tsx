import React from 'react';

import { nanoid } from '@reduxjs/toolkit';
import { FormProvider, SubmitHandler, useForm } from 'react-hook-form';
import { FormattedMessage } from 'react-intl';

import { Box, Heading, Input, Text } from '@components';
import { setSelectedMerchant } from '@store/reducers/set-merchant-slice';
import { setEnvState } from '@store/reducers/switch-live';
import { useAppDispatch, useAppSelector } from '@store/store';

const TestBusinessForm: React.FC = () => {
  const methods = useForm<MerchantListedData>();

  const dispatch = useAppDispatch();
  const { merchant: liveMerchant } = useAppSelector((state) => state.selectedMerchant);

  const handleCreateTest: SubmitHandler<MerchantListedData> = (merchant) => {
    merchant.merchant_id = nanoid(16);
    dispatch(setSelectedMerchant({ merchant, liveMerchant }));
    dispatch(setEnvState({ environment: 'SANDBOX' }));
  };

  return (
    <FormProvider {...methods}>
      <Box
        width="full"
        py="4"
        px="2"
        as="form"
        id="test-business"
        onSubmit={methods.handleSubmit(handleCreateTest)}
      >
        <Heading fontSize="sm" textTransform="uppercase" color="brand.900">
          <FormattedMessage id="business_name" />
        </Heading>

        <Text fontSize="small" fontWeight="light">
          <FormattedMessage id="enter_business_name" />
        </Text>

        <Input
          name="name"
          control={methods.control}
          placeholder="Business name"
          size="sm"
          mt="4"
          mb="2"
        />
      </Box>
    </FormProvider>
  );
};

export default TestBusinessForm;
