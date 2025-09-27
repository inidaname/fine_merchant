/* eslint-disable react-hooks/exhaustive-deps */
'use client';
import React, { useEffect } from 'react';

import { FormattedMessage } from 'react-intl';

import { Heading, Text, VStack } from '@components';
import { useRouter, useSearchParams } from '@hooks';
import PasswordResetForm from '@templates/forms/password-rest-form';

export const runtime = 'edge';

export default function ResetPassword() {
  const searchParams = useSearchParams();
  const routing = useRouter();
  const token = searchParams.get('token');

  useEffect(
    function handleSearchParam() {
      if (!token) {
        routing.replace('/login');
      }
    },
    [token]
  );

  return (
    <>
      <VStack justifyContent="center" spacing="2">
        <Heading fontWeight="600" fontSize="x-large">
          <FormattedMessage id="create_new_password" />
        </Heading>
        <Text fontSize="small">
          <FormattedMessage id="input_password" />
        </Text>
      </VStack>
      <PasswordResetForm token={token} />
    </>
  );
}
