'use client';

import React from 'react';

import { FormattedMessage } from 'react-intl';

import { Flex, Text } from '@components';
import { RiInformation2Line } from '@constant/other-icons';
import { useAppSelector } from '@store/store';
import SwitchENVForm from '@templates/forms/switch-env-form';

const LiveSwitch: React.FC = () => {
  const { environment } = useAppSelector((state) => state.env_mode);
  return (
    <Flex
      width={['auto', '308px']}
      justifyContent="space-between"
      alignItems="center"
      className="space-x-3 sm:p-2"
    >
      <Flex>
        <RiInformation2Line className="mr-4 hidden sm:block" size="20px" />
        {environment && environment === 'LIVE' ? (
          <Text fontSize="small" className="hidden sm:block">
            <FormattedMessage
              id="in_live_mode"
              defaultMessage={''}
              values={{ env_value: environment }}
            />
          </Text>
        ) : (
          <Text fontSize="small" className="hidden sm:block">
            <FormattedMessage
              id="in_test_mode"
              defaultMessage={''}
              values={{ env_value: environment ?? 'SANDBOX' }}
            />
          </Text>
        )}
      </Flex>

      <SwitchENVForm environment={environment} />
    </Flex>
  );
};

export default LiveSwitch;
