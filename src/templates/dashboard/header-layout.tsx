/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import React from "react";

import { useMediaQuery } from "@chakra-ui/react";

import { HStack, Spacer } from "@components";
import { RiMenuLine } from "@constant/other-icons";

import LiveSwitch from "./live-switch";
import OrgsList from "./orgs-list";
import UserBox from "./user-box";

import { SidebarLayout } from ".";

type Props = object;

const HeaderLayout: React.FC<Props> = () => {
  const [isMobile] = useMediaQuery("(max-width: 768px)");
  return (
    <HStack
      height="95.28px"
      className="border-b border-[#EDEDED] sm:p-[20px] w-full"
      zIndex="2"
      alignItems="center"
      position="fixed"
      backgroundColor="white"
      justifyContent="space-between"
      px="25px"
    >
      <OrgsList />{" "}
      {isMobile && (
        <SidebarLayout action={<RiMenuLine className="text-brand-700" />} />
      )}
      <HStack
        className="w-auto sm:min-w-[465px] h-[55px]"
        py="4"
        spacing={["4", "8"]}
      >
        <LiveSwitch />
        {!isMobile && <Spacer />}
        <UserBox />
      </HStack>
    </HStack>
  );
};

export default HeaderLayout;
