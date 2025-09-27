"use client";

import React from "react";

import { RiDeleteBin6Line, RiEyeLine, RiMoreLine } from "@remixicon/react";
import Link from "next/link";
import { FormattedMessage } from "react-intl";

import { IconButton, Menu, MenuButton, MenuItem, MenuList } from "@components";

type Props = object;

const ActionMenu: React.FC<Props> = () => {
  return (
    <Menu isLazy>
      <MenuButton as={IconButton} size="sm" icon={<RiMoreLine size="20px" />} />
      <MenuList p="12px">
        <MenuItem
          as={Link}
          href="./business/view"
          py="4"
          px="2"
          icon={<RiEyeLine size="20px" />}
        >
          <FormattedMessage id="view" />
        </MenuItem>
        <MenuItem py="4" px="2" icon={<RiDeleteBin6Line size="20px" />}>
          <FormattedMessage id="delete" />
        </MenuItem>
      </MenuList>
    </Menu>
  );
};

export default ActionMenu;
