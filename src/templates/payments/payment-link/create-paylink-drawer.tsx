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
  HStack,
  Text,
} from "@components";
import { useDisclosure } from "@hooks";
import NewPayLinkForm from "@templates/forms/new_pay_link_form";

type Props = object;

const CreatePaylinkDrawer = React.forwardRef<FocusableElement, Props>(
  (prop, ref) => {
    const { isOpen, onClose, onToggle } = useDisclosure();
    return (
      <>
        <Button
          width="fit-content"
          onClick={() => onToggle()}
          fontWeight="normal"
        >
          <FormattedMessage id="create_payment_link" />
        </Button>
        <Drawer
          isOpen={isOpen}
          placement="right"
          onClose={onClose}
          finalFocusRef={ref as RefObject<FocusableElement>}
          size="md"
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
                <FormattedMessage id="new_payment_link" />
              </Heading>
              <Text fontSize="small" fontWeight="light">
                <FormattedMessage id="fill_form_pay_link" />
              </Text>
            </DrawerHeader>
            <NewPayLinkForm />
            <Divider my="4" />
            <DrawerFooter
              as={HStack}
              justifyContent="space-between"
              alignItems="center"
              p="0"
            >
              <Button colorScheme="gray" variant="solid">
                <FormattedMessage id="cancel" />
              </Button>
              <Button
                form="create-pay-link-form"
                width="fit-content"
                fontWeight="normal"
              >
                <FormattedMessage id="create_payment_link" />
              </Button>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      </>
    );
  }
);

CreatePaylinkDrawer.displayName = "CreatePaylinkDrawer";

export default CreatePaylinkDrawer;
