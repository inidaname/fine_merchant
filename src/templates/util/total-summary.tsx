'use client';

import React from 'react';

import { Divider, HStack } from '@components';

import MainSummary from './main-summary';
import OtherSummary from './other-summary';

interface Props {
  id?: string;
  listChild: ListChildProps[] | ListChildProps[][];
  Icon?: React.ReactNode;
  main_details: SummaryType;
  isLoading: boolean;
  isArray?: boolean;
}

const TotalSummary: React.FC<Props> = ({ listChild, Icon, main_details, isLoading, isArray }) => {
  return (
    <HStack
      height={['166px', 'full']}
      className="border-gray-200 border p-6 rounded-[8px]"
      width={['full', 'auto']}
      justifyContent="flex-start"
      flex={['unset', isArray ? '1' : '0.5']}
      divider={<Divider orientation="vertical" />}
    >
      <MainSummary
        Icon={Icon}
        value={main_details.value}
        title={main_details.title}
        type={main_details.type}
        isLoading={isLoading}
      />
      {isArray ? (
        listChild.map((child, i) => (
          <OtherSummary
            key={main_details?.title && main_details?.title + i}
            listChild={child as ListChildProps[]}
            isLoading={isLoading}
          />
        ))
      ) : (
        <OtherSummary listChild={listChild as ListChildProps[]} isLoading={isLoading} />
      )}
    </HStack>
  );
};

export default TotalSummary;
