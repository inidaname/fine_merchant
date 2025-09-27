/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import React, { useEffect } from "react";

import { Box, Center, HStack, Spinner, VStack } from "@components";
import { usePathname, useRouter } from "@hooks";
import { useAppSelector } from "@store/store";
import { HeaderLayout, SidebarLayout } from "@templates/dashboard";

import AlertVerifyNotification from "./util/alert-verify-notification";
import FloatingVerify from "./util/floating-verify";

// export const runtime = 'edge';

const authPath = [
  "/login",
  "/register",
  "/forgot-password",
  "/otp",
  "/reset-password",
  "/invite",
];

export default function RootDashboardLayout({ children }: LayoutType) {
  const { token } = useAppSelector((state) => state.auth);
  const routes = useRouter();
  const pathName = usePathname();
  useEffect(() => {
    if (!token && !authPath.some((path) => pathName.startsWith(path))) {
      routes.replace("/login");
    }
  }, [token]);

  if (!token && !authPath.some((path) => pathName.startsWith(path))) {
    return (
      <Center className="h-screen">
        <Spinner width={["48", "md"]} height={["48", "md"]} />
      </Center>
    );
  }

  if (authPath.some((path) => pathName.startsWith(path))) {
    return children;
  }

  return (
    <Box
      position="relative"
      zIndex="0"
      className="min-h-screen"
      backgroundColor="white"
    >
      <HeaderLayout />
      <HStack
        zIndex="1"
        alignItems="flex-start"
        className=""
        position="relative"
      >
        <SidebarLayout />
        <VStack
          px="3"
          mx="4"
          justifyContent="flex-start"
          alignItems="flex-start"
          position="relative"
          flex={1}
          spacing="6"
          zIndex={2}
          pb="20"
          // bgColor="#F5F7FA"
          className="min-h-screen"
        >
          {/* For purpose of fixed layout and gap */}
          <Box height="24" />
          {children}
        </VStack>
        <FloatingVerify />
        <AlertVerifyNotification />
      </HStack>
    </Box>
  );
}
