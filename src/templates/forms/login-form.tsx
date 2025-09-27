/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import React from 'react';

import { useToast } from '@chakra-ui/react';
import Link from 'next/link';
import { SubmitHandler, useForm } from 'react-hook-form';
import { FormattedMessage } from 'react-intl';

import { ActionButton, Box, Checkbox, HStack, Input, Password } from '@components';
import { useFormatErrorMessages, useRouter } from '@hooks';
import { useLoginMutation } from '@services/endpoints';
import { setCredentials } from '@store/reducers/auth-slice';
import { setNotification } from '@store/reducers/notify-verify-login';
import { useAppDispatch } from '@store/store';
import { setSessionToken } from '@utils/session-manager';

interface FormField {
  email: string;
  password: string;
}

export default function LoginForm() {
  const [login, { isLoading, isSuccess }] = useLoginMutation();
  const route = useRouter();
  const dispatch = useAppDispatch();
  const { showErrorMessages } = useFormatErrorMessages();
  const toast = useToast();

  const {
    control,
    handleSubmit,
    formState: { isValid },
  } = useForm<FormField>();
  const onSubmit: SubmitHandler<FormField> = async (values) => {
    try {
      const user = await login(values).unwrap();
      // Set is just loggedin to check KYC Status
      dispatch(setNotification({ isJustLoggedIn: true, shouldNotify: false }));

      dispatch(setCredentials({ token: user.data.token, user: user.data.user }));

      setSessionToken(user.data.token);

      toast({
        status: 'success',
        description: 'Logged in successfully',
        position: 'top-right',
      });

      route.push('/');
    } catch (error: any) {
      showErrorMessages((error as any)?.data?.message ?? '');
    }
  };

  return (
    <Box
      width="full"
      px="5"
      className="space-y-6"
      as="form"
      id="login-form"
      onSubmit={handleSubmit(onSubmit)}
    >
      <Input
        className="w-full"
        type="email"
        control={control}
        label="email"
        name="email"
        placeholder="you@email.com"
        rules={{ required: true }}
      />
      <Password
        className="w-full"
        control={control}
        label="password"
        autoComplete="current-password"
        name="password"
        rules={{ required: true }}
      />
      <HStack justifyContent="space-between">
        <Checkbox colorScheme="brand" className="text-md text-[#454545]">
          <FormattedMessage id="remember_me" />
        </Checkbox>
        <Link className="text-brand-900 text-md" href="/forgot-password">
          <FormattedMessage id="forgot_password" />
        </Link>
      </HStack>
      <ActionButton
        isDisabled={!isValid}
        type="submit"
        isLoading={isLoading}
        form="login-form"
        loadingText="sign_in_loading"
        mt="20px"
        spinnerPlacement="end"
        successText="signed_in"
        text="sign_in"
        isSuccess={isSuccess}
        // errorText="invalid_password"
      />
    </Box>
  );
}
