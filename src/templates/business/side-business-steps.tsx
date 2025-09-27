'use client';

import React from 'react';

import Link from 'next/link';
import { useParams, usePathname } from 'next/navigation';
import { FormattedMessage } from 'react-intl';

import { ListItem, UnorderedList, VStack } from '@components';

interface Props {
  id?: string;
}

const SideBusinessSteps: React.FC<Props> = () => {
  const params = useParams();
  const pathname = usePathname();
  return (
    <VStack justifyContent="center" className="w-full h-[184px] bg-brand-900 rounded-md p-3">
      <UnorderedList color="white" className="space-y-1">
        <ListItem
          fontSize="sm"
          color={pathname === `/business/${params.slug}` ? 'accent.900' : ''}
          p="1"
        >
          <Link href={`/business/${params.slug}/`}>
            <FormattedMessage id="business_details" />
          </Link>
        </ListItem>
        <ListItem
          fontSize="sm"
          color={pathname === `/business/${params.slug}/address` ? 'accent.900' : ''}
          p="1"
        >
          <Link href={`/business/${params.slug}/address`}>
            <FormattedMessage id="address" />
          </Link>
        </ListItem>
        <ListItem
          fontSize="sm"
          color={pathname === `/business/${params.slug}/shareholder` ? 'accent.900' : ''}
          p="1"
        >
          <Link href={`/business/${params.slug}/shareholder`}>
            <FormattedMessage id="shareholder" />
          </Link>
        </ListItem>
        {/* <ListItem
          fontSize="sm"
          color={
            pathname === `/business/${params.slug}/business_document`
              ? "accent.900"
              : ""
          }
          p="1"
        >
          <Link href={`/business/${params.slug}/business_document`}>
            <FormattedMessage id="business_document" />
          </Link>
        </ListItem> */}
      </UnorderedList>
    </VStack>
  );
};

export default SideBusinessSteps;
