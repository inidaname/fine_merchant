"use client";

import React, { RefObject } from "react";

import { FocusableElement } from "@chakra-ui/utils";
import { FormattedMessage } from "react-intl";

import {
  Button,
  Divider,
  Drawer,
  DrawerCloseButton,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerOverlay,
  Heading,
  IconButton,
  Text,
} from "@components";
import { RiMoreLine } from "@constant/other-icons";
import { useDisclosure } from "@hooks";

import PaylinkDetails from "./paylink-details";

type Props = object;

const PaylinkDrawer = React.forwardRef<FocusableElement, Props>(
  (props, ref) => {
    const { isOpen, onClose, onToggle } = useDisclosure();

    return (
      <>
        <IconButton
          aria-label="button"
          size="sm"
          icon={<RiMoreLine size="20px" />}
          onClick={() => onToggle()}
        />
        <Drawer
          isOpen={isOpen}
          placement="right"
          onClose={onClose}
          finalFocusRef={ref as RefObject<FocusableElement>}
          size="xl"
        >
          <DrawerOverlay />
          <DrawerContent p="6">
            <DrawerCloseButton />
            <DrawerHeader className="bg-green-400/20 space-y-2 rounded-md">
              <Heading
                textTransform="uppercase"
                color="brand.900"
                fontSize="md"
              >
                <FormattedMessage id="transaction_details" />
              </Heading>
              <Text fontSize="small" fontWeight="light">
                <FormattedMessage id="complete_info_detail" />
              </Text>
            </DrawerHeader>
            <PaylinkDetails />
            <Divider />
            <DrawerFooter className="flex items-center justify-end">
              <Button width="fit-content">
                <FormattedMessage id="close" />
              </Button>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      </>
    );
  }
);

export default PaylinkDrawer;
PaylinkDrawer.displayName = "PaylinkDrawer";
