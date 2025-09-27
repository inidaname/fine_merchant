/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import React, { useState } from 'react';

import { useToast } from '@chakra-ui/react';
import { useRouter } from 'next/navigation';
import { SubmitHandler, useForm } from 'react-hook-form';
import { FormattedMessage } from 'react-intl';

import {
  ActionButton,
  Box,
  Button,
  ButtonGroup,
  Checkbox,
  HStack,
  Input,
  Link,
  Password,
  Select,
  Text,
} from '@components';
import { useFormatErrorMessages } from '@hooks';
import { useRegisterMutation } from '@services/endpoints';

import NigeriaPhoneInput from './phone-input';
// import { setCredentials } from '@store/reducers/auth-slice';
// import { useAppDispatch } from '@store/store';

interface FormField extends UserInput {
  confirm_password: string;
  privacy_policy: string;
}

export default function RegisterForm() {
  // const dispatch = useAppDispatch();
  const [registerUser, { isLoading, isSuccess }] = useRegisterMutation();
  const route = useRouter();
  const [step, setStep] = useState<'personal' | 'business'>('personal');
  const { showErrorMessages } = useFormatErrorMessages();
  const toast = useToast();

  const {
    control,
    handleSubmit,
    watch,
    formState: { isValid },
    register,
  } = useForm<FormField>({
    mode: 'onChange',
  });
  const onSubmit: SubmitHandler<FormField> = (values) => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { confirm_password: _, privacy_policy: __, phone_number: phone, ...rest } = values;
    let phone_number = phone.startsWith('0') ? phone.substring(1) : phone;

    // TODO: Make this country code dynamic
    phone_number = phone_number.startsWith('+234') ? phone_number : `+234${phone_number}`;
    registerUser({ ...rest, phone_number })
      .unwrap()
      .then(() => {
        route.push('/login');
        toast({
          title: 'Registered',
          status: 'success',
          position: 'top-right',
        });
      })
      .catch((error: any) => {
        showErrorMessages((error as any)?.data?.message ?? '');
      });
  };

  const password = watch('password');
  return (
    <Box width="full" className="space-y-6">
      <Box className="space-y-2">
        <Text fontWeight="light" fontSize="sm">
          Personal Info
        </Text>
        <HStack spacing="1">
          <Box width="47px" height="6px" bgColor="accent.400"></Box>
          <Box
            width="47px"
            height="6px"
            bgColor={step !== 'business' ? 'gray.300' : 'accent.300'}
          ></Box>
        </HStack>
      </Box>
      <Box width="full" as="form" id="register-form" onSubmit={handleSubmit(onSubmit)}>
        {step === 'personal' && (
          <Box width="full" px="5" className="space-y-4">
            <Input
              className="w-full"
              type="text"
              control={control}
              label="first_name"
              name="first_name"
              placeholder="First Name"
            />
            <Input
              className="w-full"
              type="text"
              control={control}
              label="last_name"
              name="last_name"
              placeholder="Last Name"
            />
            <Input
              className="w-full"
              type="email"
              control={control}
              label="email"
              name="email"
              placeholder="you@email.com"
              rules={{ required: 'email_required' }}
            />
            <NigeriaPhoneInput control={control} name="phone_number" label="phone_number" />
            <Button onClick={() => setStep('business')}>Next</Button>
          </Box>
        )}
        {step === 'business' && (
          <Box width="full" px="5" className="space-y-4">
            <Input
              className="w-full"
              type="text"
              control={control}
              label="business_name"
              name="business_name"
              placeholder="Business Name"
              rules={{ required: 'business_name' }}
            />
            <Select
              className="w-full"
              control={control}
              label="business_type"
              placeholder="Select a Business Type"
              name="business_category"
              rules={{ required: 'business_category' }}
            >
              <option selected value="registered">
                Registered
              </option>
              <option value="unregistered">Unregistered</option>
            </Select>
            {/* <Input
              className="w-full"
              type="text"
              control={control}
              label="bvn"
              name="bvn"
              placeholder="BVN"
              rules={{ required: 'bvn' }}
            /> */}
            <Password
              className="w-full"
              control={control}
              label="password"
              name="password"
              autoComplete="new-password"
              helperText="password_rules"
              rules={{ required: "Password can't be empty" }}
            />
            <Password
              className="w-full"
              control={control}
              label="confirm_password"
              name="confirm_password"
              autoComplete="new-password"
              rules={{
                required: "Password can't be empty",
                validate: (value) => value === password || 'Passwords do not match',
              }}
            />
            <ButtonGroup width="full" alignItems="center" justifyContent="center">
              <Button colorScheme="gray" width="fit-content" onClick={() => setStep('personal')}>
                <FormattedMessage id="back" />
              </Button>
              <ActionButton
                flex={1}
                isLoading={isLoading}
                loadingText="sign_up_loading"
                type="submit"
                // mt="20px"
                form="register-form"
                isDisabled={!isValid}
                text="sign_up"
                isSuccess={isSuccess}
                successText="registered"
              />
            </ButtonGroup>
            {/* {isError && (
              <Text textAlign="center" fontSize="small" color="#FB3748">
                {(error as any)?.data.error.message}
              </Text>
            )} */}
          </Box>
        )}
        <Box width="full" px="5">
          <Checkbox my="4" {...register('privacy_policy', { required: true })}>
            <Text fontSize="sm" fontWeight="light">
              I agree to the{' '}
              <Link
                color="accent.400"
                href="https://www.finecore.co/terms-condition"
                target="_blank"
              >
                <FormattedMessage id="terms_service" />
              </Link>
            </Text>
          </Checkbox>
        </Box>
      </Box>
    </Box>
  );
}
