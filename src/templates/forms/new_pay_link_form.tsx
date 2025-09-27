"use client";

import React from "react";

import { FormProvider, useForm } from "react-hook-form";
import { FormattedMessage } from "react-intl";

import { Box, Center, DrawerBody, Input, Text, Textarea } from "@components";
import AmountInput from "@templates/payments/payment-link/amount-input";

const NewPayLinkForm: React.FC = () => {
  const methods = useForm();
  return (
    <FormProvider {...methods}>
      <DrawerBody
        as="form"
        id="create-pay-link-form"
        className="mt-6 flex flex-col space-y-3"
        p="0"
      >
        <Center
          flexDir="column"
          className="w-full h-[166px] rounded-md bg-[#AEC4B71A] border border-dashed border-[#99A0AE]"
        >
          <Text
            textTransform="capitalize"
            fontSize="small"
            fontWeight="bold"
            color="brand.900"
          >
            <FormattedMessage id="upload_picture" />
          </Text>

          <Text fontSize="small" fontWeight="light">
            <FormattedMessage id="drag_drop_here" />{" "}
            <Text as="span" fontWeight="bold">
              <FormattedMessage id="upload_here" />
            </Text>
          </Text>
        </Center>
        <Box className="p-2 flex-1 space-y-5 w-full">
          <Input label="link_name" control={methods.control} name="link_name" />
          <Textarea
            label="description"
            control={methods.control}
            name="link_name"
          />
          <AmountInput />
        </Box>
      </DrawerBody>
    </FormProvider>
  );
};

export default NewPayLinkForm;
