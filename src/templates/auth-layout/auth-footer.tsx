'use client';
import React from 'react';

import { FormattedMessage } from 'react-intl';

import { Box, Link, Text } from '@components';

export default function AuthFooter() {
  const date = new Date();
  return (
    <Box width="full" className="space-y-2">
      <Text fontSize="small" color="white">
        <FormattedMessage id="by_continuing" />
        <Link
          color="accent.900"
          className="underline"
          href="https://www.finecore.co/terms-condition"
          target="_blank"
        >
          <FormattedMessage id="terms_service" />
        </Link>{' '}
        <FormattedMessage id="and" />{' '}
        <Link color="accent.900" href="https://www.finecore.co/privacy-policy" target="_blank">
          <FormattedMessage id="privacy_policy" />
        </Link>
        .
      </Text>
      <Text className="text-accent-900" fontSize="small">
        &copy; {`${date.getFullYear()} `}
        <Link
          color="accent.900"
          className="text-accent-900"
          href="https://www.finecore.co"
          target="_blank"
        >
          Finecore.co
        </Link>
      </Text>
    </Box>
  );
}
