/* eslint-disable @typescript-eslint/no-unused-vars */
'use client';

import React from 'react';

import { useToast } from '@chakra-ui/react';
import { SubmitHandler, useForm } from 'react-hook-form';

import { ActionButton, Box, Input } from '@components';
import { useRouter } from '@hooks';
import { useVerifyOTPMutation } from '@services/endpoints';

type FormField = OTPInput;

const OTPForm: React.FC = () => {
  const [verifyOTP, { isLoading, isError, isSuccess }] = useVerifyOTPMutation();
  const toast = useToast();
  const routing = useRouter();
  const {
    control,
    handleSubmit,
    formState: { isValid },
  } = useForm<FormField>();
  const onSubmit: SubmitHandler<FormField> = async (values) => {
    try {
      await verifyOTP(values).unwrap();
      toast({
        status: 'success',
        position: 'top-right',
        description: 'OTP Verified successfully',
      });
      routing.push('/reset-password');
    } catch (error) {
      toast({
        status: 'error',
        position: 'top-right',
        description: 'Failed to verify OTP',
      });
    }
  };

  return (
    <Box
      width="full"
      px="5"
      className="space-y-6"
      as="form"
      id="otp-form"
      onSubmit={handleSubmit(onSubmit)}
    >
      <Input
        className="w-full"
        type="text"
        control={control}
        name="token"
        // label="otp"
        textAlign="center"
        borderColor={isSuccess ? 'green.500' : isError ? 'red.500' : undefined}
        rules={{
          required: 'email_otp',
          maxLength: 6,
          minLength: 6,
        }}
        letterSpacing="10px"
        placeholder="- - - - - -"
        maxLength={6}
        minLength={6}
      />
      <ActionButton
        isDisabled={!isValid}
        type="submit"
        isLoading={isLoading}
        form="otp-form"
        mt="20px"
        text="send_code"
        successText="validate_success"
        // errorText="invalid_otp"
        isSuccess={isSuccess}
        loadingText="validating_otp"
        backgroundColor={isError ? 'red.500' : undefined}
      />
    </Box>
  );
};

export default OTPForm;
