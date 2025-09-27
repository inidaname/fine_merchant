"use client";

import React from "react";

import { Box, HStack } from "@components";

import SideBusinessSteps from "./side-business-steps";

interface Props {
  id?: string;
}

const MainDetail: React.FC<Props> = () => {
  return (
    <HStack
      position="relative"
      alignItems="flex-start"
      justifyContent="flex-start"
      className="w-full max-h-[710px] min-h-[700px] mt-6"
    >
      <Box className="w-[190px] h-[240px] py-1">
        <SideBusinessSteps />
      </Box>
    </HStack>
  );
};

export default MainDetail;
