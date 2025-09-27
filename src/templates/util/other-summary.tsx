import React, { useMemo } from 'react';

import { VStack } from '@components';

import ChildSummary from './child-summary';

interface Props {
  id?: string;
  listChild: ListChildProps[];
  isLoading?: boolean;
}

const OtherSummary: React.FC<Props> = ({ listChild, isLoading }) => {
  const children = useMemo(
    () => (isLoaded?: boolean) =>
      listChild?.map((child) => (
        <ChildSummary
          textColor={child.textColor}
          key={child.title}
          value={child.value}
          title={child.title}
          isLoading={isLoaded}
          type={child.type}
        />
      )),
    [listChild]
  );
  return (
    <VStack
      alignItems="flex-start"
      justifyContent="center"
      className="h-full space-y-4 px-4 py-2"
      flex={1}
    >
      {children(isLoading)}
      {/* <ChildSummary value={10} title="admins" />
      <ChildSummary value={5000} title="merchants" /> */}
    </VStack>
  );
};

export default OtherSummary;
