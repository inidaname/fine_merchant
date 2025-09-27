import React from 'react';

import { NextPage } from 'next';

import { Box, Heading, HStack, Text, VStack } from '@components';
import Back from '@templates/util/back-btn';
export const runtime = 'edge';

interface Props {
  params: { notification: string };
}

const Page: NextPage<Props> = () => {
  return (
    <Box width="full" className="space-y-6">
      <Back />
      <VStack width="full" px="6" spacing="4">
        <HStack alignItems="center" width="full" justifyContent="space-between">
          <Heading as="h6" fontSize="md" fontWeight="light">
            Onboarding failed: Review and update Business address
          </Heading>
          <Text>10/11/2025</Text>
        </HStack>
        <Box width="full">
          <Text fontSize="md" fontWeight="light">
            Onboarding Interrupted Your onboarding process has been paused due to an issue with your
            Business Address. Kindly review and update this information to resume.
          </Text>
        </Box>
      </VStack>
    </Box>
  );
};

export default Page;
