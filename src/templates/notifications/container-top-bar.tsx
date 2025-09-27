'use client';

import React from 'react';

import { FormattedMessage } from 'react-intl';

import { Divider, HStack, Text } from '@components';
import { SearchBox } from '@components/forms';

interface Props {
  section: 'all' | 'unread';
  setSection: React.Dispatch<React.SetStateAction<'all' | 'unread'>>;
}

const ContainerTopBar: React.FC<Props> = ({ section, setSection }) => {
  return (
    <HStack width="full" justifyContent="space-between" px="8">
      <HStack alignItems="center">
        <Text
          as="button"
          px="3"
          py="2"
          fontWeight="light"
          onClick={() => setSection('all')}
          className={section === 'all' ? 'text-white shadow-md rounded-md bg-accent-300' : ''}
        >
          <FormattedMessage id="all" />
        </Text>
        <Divider className="border-brand-300/50" height="8" mx="2" orientation="vertical" />
        <Text
          as="button"
          px="3"
          py="2"
          fontWeight="light"
          onClick={() => setSection('unread')}
          className={section === 'unread' ? 'text-white shadow-md rounded-md bg-accent-300' : ''}
        >
          <FormattedMessage id="unread" />
        </Text>
      </HStack>
      <SearchBox width="64" />
    </HStack>
  );
};

export default ContainerTopBar;
