/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react';

import { useToast } from '@chakra-ui/react';
import { SubmitHandler, useForm } from 'react-hook-form';
import { FormattedMessage } from 'react-intl';

import { Box, Button, Checkbox, Input, Link, Password, Text } from '@components';
import { useFormatErrorMessages, useParams, useRouter } from '@hooks';
import { useInvitedRegisterMutation } from '@services/endpoints';
import NigeriaPhoneInput from '@templates/forms/phone-input';

interface InviteRegisterFormProps {
  data: InviteDetail;
}

interface FormField {
  email: string;
  first_name: string;
  last_name: string;
  phone_number: string;
  password: string;
  privacy_policy: string;
  // confirm_password?: string;
}

const InviteRegisterForm: React.FC<InviteRegisterFormProps> = ({ data }) => {
  const [registerInvited, { isLoading }] = useInvitedRegisterMutation();
  const { showErrorMessages } = useFormatErrorMessages();
  const { code } = useParams();
  const toast = useToast();
  const router = useRouter();
  const {
    control,
    handleSubmit,
    // watch,
    register,
    formState: { isValid },
  } = useForm<FormField>({
    mode: 'onChange',
    values: {
      email: data.invited_email,
      first_name: '',
      last_name: '',
      password: '',
      phone_number: '',
      privacy_policy: '',
    },
  });
  // const password = watch('password');

  const onSubmit: SubmitHandler<FormField> = async (values) => {
    try {
      const { privacy_policy, ...rest } = values;
      await registerInvited({ ...rest, invite_code: code as string }).unwrap();
      toast({ status: 'success', position: 'top-right', description: 'Successfully registered' });
      router.replace('/login');
    } catch (error) {
      showErrorMessages((error as any).data.message);
    }
  };

  return (
    <Box width="full" as="form" id="register-form" onSubmit={handleSubmit(onSubmit)}>
      <Box width="full" px="5" className="space-y-4">
        <Input
          className="w-full"
          type="text"
          control={control}
          label="first_name"
          name="first_name"
          placeholder="First Name"
          rules={{ required: 'First Name is required' }}
        />
        <Input
          className="w-full"
          type="text"
          control={control}
          label="last_name"
          name="last_name"
          placeholder="Last Name"
          rules={{ required: 'Last Name is required' }}
        />
        <Input
          className="w-full"
          type="email"
          control={control}
          label="email"
          isDisabled
          name="email"
          placeholder="you@email.com"
          rules={{ required: 'email_required' }}
        />
        <NigeriaPhoneInput control={control} name="phone_number" label="phone_number" />
        <Password
          className="w-full"
          control={control}
          label="password"
          name="password"
          helperText="password_rules"
          rules={{ required: "Password can't be empty" }}
        />
        {/* <Password
          className="w-full"
          control={control}
          label="confirm_password"
          name="confirm_password"
          rules={{
            required: "Password can't be empty",
            validate: (value) => value === password || 'Passwords do not match',
          }}
        /> */}
        <Button isDisabled={!isValid} type="submit">
          Register
        </Button>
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
};

export default InviteRegisterForm;
