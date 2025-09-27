'use client';

import React from 'react';

import NextLink from 'next/link';
import { FormattedMessage } from 'react-intl';

import { Box, HStack, Link, Text, VStack } from '@components';
// import EmptyActivity from "@components/util/empty-activity";
import { ChevronRightIcon } from '@constant/outline-icons';
import SummaryTable from '@templates/payments/summary-table';

const RecentActivities: React.FC = () => {
  return (
    <VStack flex={1} className="" p="6">
      <HStack className="w-full" justifyContent="space-between">
        <Box>
          <Text color="blackAlpha.800" fontWeight="bold">
            <FormattedMessage id="recent_activities" />
          </Text>
          <Text color="blackAlpha.500" fontWeight="300" fontSize="small">
            <FormattedMessage id="find_most_recent" />
          </Text>
        </Box>
        <HStack>
          <Link
            as={NextLink}
            href="/payments/transactions"
            color="blackAlpha.600"
            fontSize="sm"
            fontWeight="bold"
          >
            <FormattedMessage id="see_all_transactions" />
          </Link>
          <ChevronRightIcon width="20px" height="20px" className="text-slate-400" />
        </HStack>{' '}
      </HStack>
      <SummaryTable limit={5} />
    </VStack>
  );
};

export default RecentActivities;
