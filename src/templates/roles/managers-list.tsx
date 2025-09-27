/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useMemo } from "react";

import { FormattedDate } from "react-intl";

import { Center, Td, Tr } from "@components";
import { useLazyGetInvitedQuery } from "@services/endpoints";
import { useAppSelector } from "@store/store";
// import ActionMenu from '@templates/business/action-menu';
import StatusDisplay from "@templates/util/status-display";
import TableDisplay from "@templates/util/table-display";

const ManagersList: React.FC = () => {
  const { merchant } = useAppSelector((state) => state.selectedMerchant);
  const [getInvites, { data }] = useLazyGetInvitedQuery();

  useEffect(() => {
    const invites = async () => {
      if (merchant?.merchant_id) {
        await getInvites(merchant?.merchant_id).unwrap();
      }
    };

    invites();
  }, [merchant?.merchant_id]);

  const members = useMemo(
    () =>
      data?.data && data?.data.length >= 1
        ? data?.data.map((member) => (
          <Tr key={member.id}>
            <Td borderRight="1px solid" borderColor="gray.200">
              {/* {role.description || ''} */}
            </Td>
            <Td borderRight="1px solid" borderColor="gray.200">
              {member.role_name ?? ""}
            </Td>
            <Td borderRight="1px solid" borderColor="gray.200">
              {member.invited_email ?? ""}
            </Td>
            <Td borderRight="1px solid" borderColor="gray.200">
              <FormattedDate
                value={member.created_at ?? ""}
                dateStyle="medium"
              />
            </Td>
            <Td borderRight="1px solid" borderColor="gray.200">
              <StatusDisplay status="pending" />
            </Td>
            {
              /* <Td>
                <ActionMenu />
              </Td> */
            }
          </Tr>
        ))
        : [],
    [data?.data],
  );

  console.log(data?.data);

  if (!data?.data || data?.data.length === 0) {
    return <Center>No Managers in this list yet</Center>;
  }

  return (
    <TableDisplay
      className="border"
      headers={["name", "role", "email", "date-invited", "status"]}
    >
      {members}
    </TableDisplay>
  );
};

export default ManagersList;
