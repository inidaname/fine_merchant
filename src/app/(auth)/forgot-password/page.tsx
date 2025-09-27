'use client';
import React from 'react';

import Link from 'next/link';
import { FormattedMessage } from 'react-intl';

import { Heading, Text, VStack } from '@components';
import EmailRecoveryForm from '@templates/forms/email-recovery-form';

export const runtime = 'edge';

export default function ForgotPassword() {
  return (
    <>
      <VStack justifyContent="center" spacing="2">
        <Heading fontWeight="600" className="text-center" fontSize="x-large">
          <FormattedMessage id="recovery_email" />
        </Heading>
        <Text fontSize="small" className="text-center">
          <FormattedMessage id="email_details" />
        </Text>
      </VStack>
      <EmailRecoveryForm />
      <Text fontSize="small" color="#888888">
        <Link className="text-brand-700 underline" href="/login">
          <FormattedMessage id="login_here" />
        </Link>
      </Text>
    </>
  );
}
