/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';
import React from 'react';

import { FormControl, FormLabel, Input, useToast } from '@chakra-ui/react';
import { SubmitHandler, useForm } from 'react-hook-form';

import { Box, Stack } from '@components';
import { useFormatErrorMessages } from '@hooks';
import { useCreateFinanceDynamicAccountMutation } from '@services/endpoints';

interface Props {
  merchant_id: string;
}

interface FormField {
  amount: string;
  duration_in_minutes: string;
}

const CreateAccountDynamicForm: React.FC<Props> = ({ merchant_id }) => {
  const form = useForm<FormField>();
  const [createAcct] = useCreateFinanceDynamicAccountMutation();
  const toast = useToast();
  const { showErrorMessages } = useFormatErrorMessages();
  const onSubmit: SubmitHandler<FormField> = async (value) => {
    try {
      const detail = await createAcct({
        merchant_id,
        amount: Number(value.amount),
        duration_in_minutes: Number(value.duration_in_minutes),
      }).unwrap();
      toast({
        description: detail?.message,
        position: 'top-right',
        status: 'success',
      });
    } catch (error) {
      console.log('error', error);
      showErrorMessages((error as any)?.data?.message ?? '');
    }
  };

  return (
    <Box
      className="w-full min-h-[180px]"
      as="form"
      id="create-dynamic-account"
      onSubmit={form.handleSubmit(onSubmit)}
    >
      <Stack my="2">
        <FormControl>
          <FormLabel fontWeight="light" fontSize="sm">
            Amount
          </FormLabel>
          <Input size="sm" type="text" {...form.register('amount')} />
        </FormControl>
        <FormControl>
          <FormLabel fontWeight="light" fontSize="sm">
            Duration
          </FormLabel>
          <Input size="sm" type="text" {...form.register('duration_in_minutes')} />
        </FormControl>
      </Stack>
    </Box>
  );
};

export default CreateAccountDynamicForm;
