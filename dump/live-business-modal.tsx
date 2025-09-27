'use client';

import React from 'react';

import { FormattedMessage } from 'react-intl';

import { Box, Button, Divider, Heading, HStack, Text } from '@components';
import { RiArrowRightUpLine } from '@constant/other-icons';
import AlertDisplay from '@templates/util/alert-display';

// import SwitchLiveAction from "./siwtch-live-action";

interface Props {
  text?: string;
}

const LiveBusinessModal: React.FC<Props> = ({ text = 'test' }) => {
  return (
    <AlertDisplay
      action={
        <Button
          width="fit-content"
          fontWeight="light"
          rightIcon={<RiArrowRightUpLine />}
          size="sm"
          ml="4"
        >
          <FormattedMessage id={text} />
        </Button>
      }
      footer={(onClose) => (
        <HStack justifyContent="space-between" fontWeight="light" width="full" alignItems="center">
          <Button size="sm" width="fit-content" colorScheme="gray" onClick={onClose}>
            <FormattedMessage id="stay_test_mode" />
          </Button>
          {/* <SwitchLiveAction onClose={onClose} /> */}
        </HStack>
      )}
    >
      <Box width="full" py="4" px="2" className="space-y-2">
        <Heading fontSize="sm" textTransform="uppercase" color="brand.900">
          <FormattedMessage id="switch_live_mode_head" />
        </Heading>

        <Text fontSize="small" fontWeight="light">
          <FormattedMessage id="onboard_requires" />
        </Text>
      </Box>
      <Divider orientation="horizontal" />
    </AlertDisplay>
  );
};

export default LiveBusinessModal;
