'use client';

import React from 'react';

import Image from 'next/image';
import { FormattedMessage } from 'react-intl';

import { Button, Center, Heading, HStack, Text } from '@components';
import { RiArrowRightCircleLine, RiInformation2Line } from '@constant/other-icons';
import { useRouter } from '@hooks';
import TestBusinessModal from '@templates/dashboard/test-business-modal';

const EmptyBusiness: React.FC = () => {
  const route = useRouter();

  return (
    <Center flexDirection="column" flex={1} className="w-full p-4 bg-white space-y-6">
      <Image src="/assets/Fintech_icon.svg" alt="Finetech Icon" width={200} height={200} />
      <Center flexDirection="column" className="space-y-2">
        <Heading fontSize="md">
          <FormattedMessage id="welcome_finecore" />
        </Heading>
        <Text textAlign="center" fontSize="sm">
          <FormattedMessage id="seamlessly_create" />{' '}
          <Text fontWeight="bold" as="span">
            4 <FormattedMessage id="easy_steps" />{' '}
          </Text>
          <FormattedMessage id="to_get_started" />
        </Text>
      </Center>
      <HStack maxWidth="700px" p="4" rounded="md" className="my-8 bg-accent-300/25">
        <RiInformation2Line size="20px" />
        <Text fontWeight="light" fontSize="small">
          <FormattedMessage id="explore_test" />
        </Text>
        <TestBusinessModal />
      </HStack>
      <Button
        onClick={() => route.push('/get-started')}
        width="fit-content"
        rightIcon={<RiArrowRightCircleLine />}
      >
        <FormattedMessage id="go_live" />
      </Button>
    </Center>
  );
};

export default EmptyBusiness;
