"use client";

import React from "react";

import { FormattedMessage } from "react-intl";

import { Box, Button } from "@components";
import { SearchBox } from "@components/forms";
import { PlusIcon } from "@constant/outline-icons";
import ListBusiness from "@templates/business/list-business";

export default function Business() {
  return (
    <>
      <Button
        width="xs"
        alignSelf="flex-end"
        rightIcon={<PlusIcon width="20px" height="20px" />}
      >
        <FormattedMessage id="new_business" />
      </Button>
      <Box className="w-full space-y-8">
        <SearchBox width="xs" />
        <ListBusiness />
      </Box>
    </>
  );
}
