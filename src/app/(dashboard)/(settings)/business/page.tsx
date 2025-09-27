import React from 'react';

import { NextPage } from 'next';
// import NextLink from 'next/link';

import { Divider, HStack, Spacer, VStack } from '@components';
import BusinessDetails from '@templates/business/business_detail';

export const runtime = 'edge';

const Page: NextPage = () => {
  return (
    <VStack width="full" flex={1} divider={<Divider width="full" />}>
      <BusinessDetails />
      <HStack p="2" width="full" alignItems="center" justifyContent="flex-end">
        {/* <Link
          as={NextLink}
          href="business/manage_business"
          borderColor="blackAlpha.800"
          borderWidth="thin"
          rounded="md"
          width="fit-content"
          className="hover:bg-gray-300/50"
          px="4"
          py="2"
        >
          Update Business Detail
        </Link> */}
      </HStack>
      <Spacer />
    </VStack>
  );
};

export default Page;
