'use client';

import React from 'react';

import { SubmitHandler, useForm } from 'react-hook-form';

import { Box, Input, Textarea } from '@components';

interface FormData {
  description: string;
  amount: string;
}

const FundWalletForm: React.FC = () => {
  const methods = useForm<FormData>();
  const onSumbit: SubmitHandler<FormData> = () => {};

  return (
    <Box
      as="form"
      id="fund-wallet-form"
      width="full"
      className="space-y-3"
      onSubmit={methods.handleSubmit(onSumbit)}
    >
      <Textarea control={methods.control} label="description" name="description" />
      <Input control={methods.control} name="amount" label="Amount" />
    </Box>
  );
};

export default FundWalletForm;
