'use client';

import React from 'react';

import Link from 'next/link';
import { FormattedMessage } from 'react-intl';

import { Box, Divider, HStack, Stack, Text } from '@components';
import { useParams, usePathname } from '@hooks';
import SideBusinessSteps from '@templates/business/side-business-steps';
// import TopBusinessDetail from '@templates/business/top-business-detail';
import Back from '@templates/util/back-btn';
export const runtime = 'edge';

export default function SlugLayout({ children }: LayoutType) {
  const params = useParams();
  const pathname = usePathname();
  return (
    <>
      <Back />
      <Stack flexDirection="column" className="w-full p-8" flex={1}>
        {/* <TopBusinessDetail /> */}
        <Divider orientation="horizontal" color="#40ADFC" />
        <HStack
          position="relative"
          alignItems="flex-start"
          justifyContent="flex-start"
          className="w-full mt-6"
          spacing="6"
        >
          <Box className="w-[190px] h-[240px] py-1">
            <SideBusinessSteps />
            <Divider orientation="horizontal" my="4" size="md" />
            <Text
              className={'w-full rounded-lg shadow text-center'}
              fontSize="sm"
              fontWeight="bold"
              bgColor={pathname === `/business/${params.slug}/managers` ? 'accent.900' : 'gray.300'}
              p="3"
            >
              <Link href={`/business/${params.slug}/managers`}>
                <FormattedMessage id="managers" />
              </Link>
            </Text>
          </Box>
          <Box
            flex={1}
            maxHeight="600px"
            pb="10"
            css={{
              '&::-webkit-scrollbar': {
                display: 'none',
              },
              '-ms-overflow-style': 'none',
              'scrollbar-width': 'none',
            }}
            overflowY="scroll"
          >
            {children}
          </Box>
        </HStack>
      </Stack>
    </>
  );
}
