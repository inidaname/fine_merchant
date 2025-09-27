"use client";

import React, { memo } from "react";

import { FormattedMessage } from "react-intl";

import {
  Button,
  GridItem,
  HStack,
  Menu,
  MenuButton,
  Text,
  VStack,
} from "@components";
import EmptyActivity from "@components/util/empty-activity";
import { ChevronDownIcon } from "@constant/outline-icons";

interface Props {
  id?: string;
  title: string;
}

const ListServiceActivities: React.FC<Props> = ({ title }) => {
  return (
    <GridItem
      as={VStack}
      p="4"
      className="border border-gray-200 rounded-md"
      spacing="30px"
    >
      <HStack className="w-full" justifyContent="space-between">
        <Text
          textTransform="uppercase"
          className="text-gray-800"
          fontWeight="bold"
          fontSize="sm"
        >
          <FormattedMessage id={title} />
        </Text>
        <Menu>
          <MenuButton
            as={Button}
            rightIcon={<ChevronDownIcon width="15px" height="15px" />}
            variant="ghost"
            fontWeight="lighter"
            fontSize="sm"
            size="sm"
          >
            <FormattedMessage id="last_7_days" />
          </MenuButton>
        </Menu>
      </HStack>
      <EmptyActivity />
    </GridItem>
  );
};

export default memo(ListServiceActivities);
