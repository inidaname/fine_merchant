"use client";

import React from "react";

import { NextPage } from "next";

import { Box, Stack } from "@components";
import { SearchBox } from "@components/forms";
import InviteManagerModal from "@templates/business/invite-manager-modal";
import ManagersList from "@templates/roles/managers-list";
import RoleManagerStats from "@templates/roles/role-manager-stats";
import Back from "@templates/util/back-btn";

export const runtime = "edge";

const Page: NextPage = () => {
  return (
    <>
      <Back />
      <RoleManagerStats />
      <Box width="full" className="space-y-6">
        <Stack width="full" justifyContent="space-between">
          <SearchBox width={["full", "sm"]} />
          <InviteManagerModal />
        </Stack>
        <ManagersList />
      </Box>
    </>
  );
};

export default Page;
