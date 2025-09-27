'use client';

import React from 'react';

import NextLink from 'next/link';
import { FormattedMessage } from 'react-intl';

import { Box, HStack, Link } from '@components';
import { SearchBox } from '@components/forms';
import RoleList from '@templates/roles/role-list';
import RoleManagerStats from '@templates/roles/role-manager-stats';
export const runtime = 'edge';

export default function Roles() {
  return (
    <>
      <RoleManagerStats />
      <Box className="w-full space-y-8">
        <HStack width="full" alignItems="center" justifyContent="space-between" spacing="2">
          <SearchBox width="sm" />
          <Link
            className="bg-brand-900 rounded-md"
            as={NextLink}
            fontWeight="medium"
            color="white"
            href="./managers"
            width="fit-content"
            py="2"
            fontSize="sm"
            px="4"
            alignSelf="flex-end"
          >
            <FormattedMessage id="managers" />
          </Link>
        </HStack>
        <RoleList />
      </Box>
    </>
  );
}
