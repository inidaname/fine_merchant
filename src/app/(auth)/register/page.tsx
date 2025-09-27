'use client';

import React from 'react';

import Link from 'next/link';
import { FormattedMessage } from 'react-intl';

import { Heading, Text, VStack } from '@components';
import RegisterForm from '@templates/forms/register-form';

export const runtime = 'edge';

export default function Register() {
  return (
    <>
      <VStack justifyContent="center" spacing="2">
        <Heading fontWeight="600" fontSize="x-large">
          <FormattedMessage id="get_started" />
        </Heading>
        <Text fontSize="small">
          <FormattedMessage id="fill_form" />
        </Text>
      </VStack>
      <RegisterForm />
      <Text fontSize="small" color="#888888">
        <FormattedMessage id="have_account" />{' '}
        <Link className="text-brand-700 underline" href="/login">
          <FormattedMessage id="login_here" />
        </Link>
      </Text>
    </>
  );
}
