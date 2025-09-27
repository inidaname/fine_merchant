/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';
import React from 'react';

import { FormControl, FormLabel, Input, useToast } from '@chakra-ui/react';
import { SubmitHandler, useForm } from 'react-hook-form';

import { Box, Stack } from '@components';
import { useFormatErrorMessages } from '@hooks';
import { useCreateFinanceStaticAccountMutation } from '@services/endpoints';

interface Props {
  merchant_id: string;
}

interface FormField {
  first_name: string;
  last_name: string;
  email_address: string;
  phone_number: string;
}

const CreateStaticAccountForm: React.FC<Props> = ({ merchant_id }) => {
  const form = useForm<FormField>();
  const [createAcct] = useCreateFinanceStaticAccountMutation();
  const toast = useToast();
  const { showErrorMessages } = useFormatErrorMessages();
  const onSubmit: SubmitHandler<FormField> = async (value) => {
    try {
      const detail = await createAcct({
        merchant_id,
        ...value,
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
      id="create-static-account"
      onSubmit={form.handleSubmit(onSubmit)}
    >
      <Stack my="2" spacing="4">
        <FormControl>
          <FormLabel fontWeight="light" fontSize="sm">
            First Name
          </FormLabel>
          <Input size="sm" {...form.register('first_name')} />
        </FormControl>
        <FormControl>
          <FormLabel fontWeight="light" fontSize="sm">
            Last Name
          </FormLabel>
          <Input size="sm" {...form.register('last_name')} />
        </FormControl>
      </Stack>
      <Stack my="5" spacing="4">
        <FormControl>
          <FormLabel fontWeight="light" fontSize="sm">
            Email
          </FormLabel>
          <Input size="sm" type="email" {...form.register('email_address')} />
        </FormControl>
        <FormControl>
          <FormLabel fontWeight="light" fontSize="sm">
            Phone
          </FormLabel>
          <Input size="sm" type="text" {...form.register('phone_number')} />
        </FormControl>
      </Stack>
    </Box>
  );
};

export default CreateStaticAccountForm;
