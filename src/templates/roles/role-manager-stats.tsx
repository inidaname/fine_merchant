import React from "react";

import { FormattedMessage, FormattedNumber } from "react-intl";

import { Box, Divider, Stack, Text } from "@components";
import { RiGroupLine } from "@constant/other-icons";

const RoleManagerStats: React.FC = () => {
  return (
    <Stack
      height={["auto", "124px"]}
      width={["full", "xl"]}
      divider={<Divider orientation="vertical" height="full" />}
      className="border"
      spacing="4"
      px="3"
      py="3"
    >
      <Box width="160px" height="full" className="space-y-3">
        <RiGroupLine />
        <Text fontWeight="medium" color="brand.900">
          <FormattedMessage id="managers" />
        </Text>
        <Text>
          <FormattedNumber value={0} />
        </Text>
      </Box>
      <Box className="space-y-3">
        <Text fontWeight="light" fontSize="xs">
          Operation Managers
        </Text>
        <Text>0</Text>
      </Box>
      <Box className="space-y-3">
        <Text fontWeight="light" fontSize="xs">
          Developers
        </Text>
        <Text>0</Text>
      </Box>
    </Stack>
  );
};

export default RoleManagerStats;
