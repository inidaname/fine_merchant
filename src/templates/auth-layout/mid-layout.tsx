'use client';

import React from 'react';

import { FormattedMessage } from 'react-intl';

import { Heading, Text, VStack } from '@components';
import { usePathname } from '@hooks';

const MidLayout: React.FC = () => {
  const router = usePathname();
  return (
    <VStack justifyContent="center" width="full" alignItems="flex-start" mb="28">
      {router.match('/register') && (
        <Heading width="96" fontSize="5xl">
          <Text as="span" color="white">
            <FormattedMessage id="let_help" />
          </Text>{' '}
          <Text as="span" color="accent.400">
            <FormattedMessage id="do_business" />
          </Text>
        </Heading>
      )}
    </VStack>
  );
};

export default MidLayout;
