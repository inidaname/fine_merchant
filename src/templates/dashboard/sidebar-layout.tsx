"use client";

import React, { useMemo } from "react";

import {
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerOverlay,
  useDisclosure,
  useMediaQuery,
} from "@chakra-ui/react";
import { RiSettings2Line } from "@remixicon/react";
import { FormattedMessage } from "react-intl";

import { Box, HStack, Link, Spacer, Text, VStack } from "@components";
// import { SearchBox } from '@components/forms';
// import SidebarLink from '@components/util/sidebar-link';

import SidebarMenus from "./sidebar-menus";

type Props = object;

const SidebarLayout: React.FC<Props> = () => {
  const menus = useMemo(
    () =>
      SidebarMenus.map(({ title, Child }, index) => (
        <VStack key={`${title}-${index}`} className="w-full">
          <Text
            textAlign="left"
            alignSelf="flex-start"
            casing="uppercase"
            fontSize="small"
            fontWeight="normal"
            color="#99A0AE"
            ml="2px"
          >
            <FormattedMessage id={title} />
          </Text>
          <VStack width="full" pl="1">
            <Child />
          </VStack>
        </VStack>
      )),
    [],
  );

  return (
    <Box width="280px" position="relative">
      <VStack
        spacing="20px"
        position="fixed"
        top={0}
        zIndex={2}
        width="280px"
        overflow="scroll"
        backgroundColor="white"
        mb="10"
        justifyContent="flex-start"
        className="px-4 pb-8 mt-2 max-h-[690px] min-h-[770px] border-r border-[#E1E4EA]"
        css={{
          "&::-webkit-scrollbar": {
            display: "none",
          },
          "-ms-overflow-style": "none",
          "scrollbar-width": "none",
        }}
        overflowY="scroll"
      >
        {/* For purpose of fixed layout and gap */}
        <Box height={["0", "24"]} position="relative" />
        {/* TODO: bring this back when fully ready */}
        {/* <SearchBox withIcon /> */}
        {menus}
        <Spacer height="28" />
        <HStack
          position="relative"
          minHeight="36px"
          className={`space-x-1 w-full`}
          justifyContent="flex-start"
          py="3"
          px="2"
        >
          <RiSettings2Line size="20px" className="text-brand-900" />
          <Link
            href="https://documenter.getpostman.com/view/38720320/2sB2j4eW8P"
            color="#454545"
            textAlign="left"
            flex={1}
            target="_blank"
          >
            <FormattedMessage id="api_docs" />
          </Link>
        </HStack>
      </VStack>
    </Box>
  );
};

interface MobileMenu {
  action?: React.ReactElement;
}

const Mobile: React.FC<MobileMenu> = ({ action }) => {
  const { isOpen, onClose, onOpen } = useDisclosure();
  const [isMobile] = useMediaQuery("(max-width: 768px)");

  if (!isMobile) {
    return <SidebarLayout />;
  }

  return (
    <React.Fragment>
      {action && React.cloneElement(action, { onClick: onOpen })}
      <Drawer placement="left" onClose={onClose} isOpen={isOpen}>
        <DrawerOverlay />
        <DrawerContent>
          <DrawerBody onClick={onClose}>
            <SidebarLayout />
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </React.Fragment>
  );
};

export default Mobile;
