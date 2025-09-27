/* eslint-disable @typescript-eslint/no-unused-vars */
'use client';

import React from 'react';

import { useToast } from '@chakra-ui/react';
import { SubmitHandler, useForm } from 'react-hook-form';

import { ActionButton, Box, Input } from '@components';
import { useRouter } from '@hooks';
import { useForgotPasswordMutation } from '@services/endpoints';

type FormField = EmailRecovery;

const EmailRecoveryForm: React.FC = () => {
  const [sendOTP, { isLoading, isSuccess }] = useForgotPasswordMutation();
  const toast = useToast();
  const routing = useRouter();
  const {
    control,
    handleSubmit,
    formState: { isValid },
  } = useForm<FormField>();
  const onSubmit: SubmitHandler<FormField> = async (values) => {
    try {
      await sendOTP(values).unwrap();
      toast({
        position: 'top-right',
        status: 'success',
        description: 'Check your email for more instructions',
      });
      routing.push('/login');
    } catch (err) {
      toast({
        position: 'top-right',
        status: 'error',
        description: 'Error requesting password reset',
      });
    }
  };
  return (
    <Box
      width="full"
      px="5"
      className="space-y-6"
      as="form"
      id="email-recovery-form"
      onSubmit={handleSubmit(onSubmit)}
    >
      <Input
        className="w-full"
        type="email"
        control={control}
        name="email"
        label=" "
        placeholder="enter your email"
        rules={{ required: 'email_required' }}
      />
      <ActionButton
        isDisabled={!isValid}
        type="submit"
        isLoading={isLoading}
        form="email-recovery-form"
        text="send_code"
        loadingText="sending_otp"
        // errorText="otp_failed"
        isSuccess={isSuccess}
        successText="otp_sent"
      />
    </Box>
  );
};

export default EmailRecoveryForm;
