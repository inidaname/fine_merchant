/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import React from 'react';

import { useToast } from '@chakra-ui/react';
import { SubmitHandler, useForm } from 'react-hook-form';
import { FormattedMessage } from 'react-intl';

import { Box, Button, Password } from '@components';
import { useRouter } from '@hooks';
import { useVerifyOTPMutation } from '@services/endpoints';

interface FormField {
  confirm_password: string;
  new_password: string;
}

export default function PasswordResetForm({ token }: { token: string | null }) {
  const [forgotPassword] = useVerifyOTPMutation();
  const { control, handleSubmit } = useForm<FormField>();
  const routing = useRouter();
  const toast = useToast();

  const onSubmit: SubmitHandler<FormField> = async (values) => {
    forgotPassword({ new_password: values.new_password, token: token! })
      .unwrap()
      .then(() => {
        toast({
          status: 'success',
          position: 'top-right',
          description: 'Password successfully changed',
        });
        routing.replace('/login');
      })
      .catch((err: any) => {
        if (err) {
          toast({
            status: 'error',
            position: 'top-right',
            description: err.error,
          });
        }
      });
  };
  return (
    <Box
      width="full"
      px="5"
      className="space-y-6"
      as="form"
      id="reset-password-form"
      onSubmit={handleSubmit(onSubmit)}
    >
      <Password
        className="w-full"
        control={control}
        label="new_password"
        name="new_password"
        helperText="password_rules"
      />
      <Password
        className="w-full"
        control={control}
        label="confirm_password"
        name="confirm_password"
      />
      <Button form="reset-password-form" type="submit" mt="20px">
        <FormattedMessage id="reset_password" />
      </Button>
    </Box>
  );
}
