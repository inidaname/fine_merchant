"use client";

import React, { useMemo } from "react";

import { Center, Td, Tr } from "@components";
import { useGetAllRolesQuery } from "@services/endpoints";
import ActionMenu from "@templates/business/action-menu";
import StatusDisplay from "@templates/util/status-display";
import TableDisplay from "@templates/util/table-display";

interface Props {
  id?: string;
}

const RoleList: React.FC<Props> = () => {
  const { data } = useGetAllRolesQuery();
  const roles = useMemo(
    () =>
      data?.data && data?.data.length >= 1
        ? data?.data.map((role) => (
          <Tr key={role.id}>
            <Td borderRight="1px solid" borderColor="gray.200">
              {role.role_name || ""}
            </Td>
            <Td borderRight="1px solid" borderColor="gray.200">
              {role.description || ""}
            </Td>
            <Td borderRight="1px solid" borderColor="gray.200">
              <StatusDisplay status="pending" />
            </Td>
            <Td>
              <ActionMenu />
            </Td>
          </Tr>
        ))
        : [],
    [data?.data],
  );

  if (!data?.data || data?.data.length === 0) {
    return <Center>No Roles in this list yet</Center>;
  }

  return (
    <TableDisplay
      className="border"
      headers={["name", "description", "status", "actions"]}
    >
      {roles}
    </TableDisplay>
  );
};

export default RoleList;
