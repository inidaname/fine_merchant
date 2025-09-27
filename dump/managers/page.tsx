"use client";

import React from "react";

import { NextPage } from "next";
import { FormattedDate } from "react-intl";

import { Td, Tr, VStack } from "@components";
import ActionMenu from "@templates/business/action-menu";
import InviteManagerModal from "@templates/business/invite-manager-modal";
import StatusDisplay from "@templates/util/status-display";
import TableDisplay from "@templates/util/table-display";

const Slug: NextPage = () => {
  return (
    <VStack className="w-full">
      <InviteManagerModal />
      <TableDisplay
        className="border w-full"
        headers={["name", "email", "role", "date_created", "status", "actions"]}
      >
        <Tr>
          <Td borderRight="1px solid" borderColor="gray.200">
            The Name
          </Td>
          <Td borderRight="1px solid" borderColor="gray.200">
            Just Type
          </Td>
          <Td borderRight="1px solid" borderColor="gray.200">
            Just Type
          </Td>
          <Td borderRight="1px solid" borderColor="gray.200">
            <FormattedDate value={new Date()} dateStyle="medium" />
          </Td>
          <Td borderRight="1px solid" borderColor="gray.200">
            <StatusDisplay status="pending" />
          </Td>
          <Td>
            <ActionMenu />
          </Td>
        </Tr>
      </TableDisplay>
    </VStack>
  );
};

export default Slug;
