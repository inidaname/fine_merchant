"use client";

import React, { memo } from "react";

import { FormattedDate } from "react-intl";

import { Td, Tr } from "@components";
import StatusDisplay from "@templates/util/status-display";
import TableDisplay from "@templates/util/table-display";

import ActionMenu from "./action-menu";

const ListBusiness: React.FC = () => {
  return (
    <TableDisplay
      className="border"
      headers={["name", "business_type", "date_created", "status", "actions"]}
    >
      <Tr>
        <Td borderRight="1px solid" borderColor="gray.200">
          The Name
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
  );
};

export default memo(ListBusiness);
