"use client";

import React, { memo, useMemo } from "react";

import { FormattedMessage } from "react-intl";

import { Box, Text } from "@components";

interface Props {
  data: object;
}

const DataDisplay: React.FC<Props> = ({ data }) => {
  const filteredData = useMemo(() => {
    return Object.entries(data).filter(([key]) => key !== "id");
  }, [data]);

  return (
    <Box className="w-full space-y-3">
      {filteredData.map(([key, value]) => (
        <Box className="space-y-1" key={key}>
          <Text fontSize="small" color="gray.500">
            <FormattedMessage id={key} />
          </Text>
          <Text fontSize="small" color="gray.800">
            {value as string}
          </Text>
        </Box>
      ))}
    </Box>
  );
};

export default memo(DataDisplay);
