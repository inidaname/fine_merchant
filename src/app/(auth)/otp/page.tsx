'use client';
import React from 'react';

import { FormattedMessage } from 'react-intl';

import { Heading, VStack } from '@components';
import OTPForm from '@templates/forms/otp-form';

export const runtime = 'edge';

export default function InputOTP() {
  return (
    <>
      <VStack justifyContent="center" spacing="2">
        <Heading fontWeight="600" className="text-center" fontSize="x-large">
          <FormattedMessage id="enter_otp" />
        </Heading>
        {/* <Text fontSize="small" className="text-center text-gray-500">
          <FormattedMessage id="enter_code" />
          <br /> ha***@**ml.*om
        </Text> */}
      </VStack>
      <OTPForm />
    </>
  );
}
