"use client";

import React from "react";

import { FormattedMessage } from "react-intl";

import { Button, Divider, HStack } from "@components";
import { RiArrowRightUpLine } from "@constant/other-icons";
import TestBusinessForm from "@templates/forms/test-business-form";
import AlertDisplay from "@templates/util/alert-display";

interface Props {
  text?: string;
}

const TestBusinessModal: React.FC<Props> = ({ text = "test" }) => {
  return (
    <AlertDisplay
      action={
        <Button
          width="fit-content"
          colorScheme="accent"
          fontWeight="light"
          rightIcon={<RiArrowRightUpLine />}
          size="sm"
          ml="4"
          backgroundColor="accent.300"
        >
          <FormattedMessage id={text} />
        </Button>
      }
      footer={(onClose) => (
        <HStack
          justifyContent="space-between"
          fontWeight="light"
          width="full"
          alignItems="center"
        >
          <Button
            size="sm"
            width="fit-content"
            colorScheme="gray"
            onClick={onClose}
          >
            <FormattedMessage id="cancel" />
          </Button>
          <Button
            size="sm"
            fontWeight="light"
            type="submit"
            onClickCapture={onClose}
            // @TODO: run a toast or notification for success or failure
            width="fit-content"
            form="test-business"
          >
            <FormattedMessage id="get_started" />
          </Button>
        </HStack>
      )}
    >
      <TestBusinessForm />
      <Divider orientation="horizontal" />
    </AlertDisplay>
  );
};

export default TestBusinessModal;
