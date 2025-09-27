/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';
import React from 'react';

import { FormControl, FormLabel, Input, useToast } from '@chakra-ui/react';
import { SubmitHandler, useForm } from 'react-hook-form';

import { Box, HStack } from '@components';
import { useFormatErrorMessages } from '@hooks';
import { useCreateFinanceWalletMutation } from '@services/endpoints';

interface Props {
  merchant_id: string;
}

interface FormField {
  first_name: string;
  last_name: string;
  email: string;
  phone_number: string;
  address: string;
  date_of_birth: string;
  bvn: string;
}

const CreateWalletForm: React.FC<Props> = ({ merchant_id }) => {
  const form = useForm<FormField>();
  const [createAcct] = useCreateFinanceWalletMutation();
  const toast = useToast();
  const { showErrorMessages } = useFormatErrorMessages();
  const onSubmit: SubmitHandler<FormField> = async (value) => {
    try {
      const [year, month, day] = value.date_of_birth.split('-');
      const detail = await createAcct({
        ...value,
        merchant_id,
        date_of_birth: `${day}-${month}-${year}`,
      }).unwrap();
      toast({
        description: detail?.message,
        position: 'top-right',
        status: 'success',
      });
    } catch (error) {
      showErrorMessages((error as any)?.data?.message ?? '');
    }
  };

  return (
    <Box
      className="w-full mb-10"
      as="form"
      id="create-wallet-finance"
      onSubmit={form.handleSubmit(onSubmit)}
    >
      <HStack my="2" spacing="4">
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
      </HStack>
      <HStack my="5" spacing="4">
        <FormControl>
          <FormLabel fontWeight="light" fontSize="sm">
            Email
          </FormLabel>
          <Input size="sm" type="email" {...form.register('email')} />
        </FormControl>
        <FormControl>
          <FormLabel fontWeight="light" fontSize="sm">
            Phone
          </FormLabel>
          <Input size="sm" type="text" {...form.register('phone_number')} />
        </FormControl>
      </HStack>
      <HStack my="5" spacing="4">
        <FormControl>
          <FormLabel fontWeight="light" fontSize="sm">
            Date of Birth
          </FormLabel>
          <Input size="sm" type="date" {...form.register('date_of_birth')} />
        </FormControl>
        <FormControl>
          <FormLabel fontWeight="light" fontSize="sm">
            BVN
          </FormLabel>
          <Input size="sm" type="text" {...form.register('bvn')} />
        </FormControl>
      </HStack>
      <FormControl>
        <FormLabel fontWeight="light" fontSize="sm">
          Address
        </FormLabel>
        <Input size="sm" type="text" {...form.register('address')} />
      </FormControl>
    </Box>
  );
};

export default CreateWalletForm;
