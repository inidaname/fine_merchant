/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-non-null-asserted-optional-chain */
"use client";

import React from "react";

import { useToast } from "@chakra-ui/react";
import { SubmitHandler, useForm } from "react-hook-form";
import { FormattedMessage } from "react-intl";

import {
  Box,
  Button,
  ButtonGroup,
  // HStack,
  Input,
  Stack,
  Text,
  VStack,
} from "@components";
import { useFormatErrorMessages } from "@hooks";
import {
  useEditCallbackURLMutation,
  useGetMerchantByIdQuery,
} from "@services/endpoints";
import { useAppSelector } from "@store/store";
import ModalDisplay from "@templates/util/modal-display";

interface CallbackForm {
  callback_url: string;
  sandbox_callback_url?: string;
}

const WebHookForm: React.FC<{ url: string; id: string }> = ({ url, id }) => {
  const [addURL, { isLoading }] = useEditCallbackURLMutation();
  const { showErrorMessages } = useFormatErrorMessages();
  const toast = useToast();
  const form = useForm<CallbackForm>({
    values: {
      callback_url: url,
    },
  });
  const onSubmit: SubmitHandler<CallbackForm> = async (values) => {
    try {
      await addURL({
        callback_url: values.callback_url,
        sandbox_callback_url: values.sandbox_callback_url,
        merchant_id: id,
      }).unwrap();
      toast({
        status: "success",
        position: "top-right",
        description: "Successfully updated the callback URL",
      });
    } catch (error) {
      showErrorMessages((error as any).data.message);
    }
  };

  return (
    <Box
      my="5"
      id="update_callback"
      as="form"
      className="space-y-4"
      onSubmit={form.handleSubmit(onSubmit)}
    >
      <Input
        type="url"
        placeholder="https://something.com"
        control={form.control}
        name="callback_url"
        label="callback_url"
      />
      <Input
        type="url"
        control={form.control}
        placeholder="https://local-something.com"
        name="sandbox_callback_url"
        label="sandbox_callback_url"
      />
      <ButtonGroup>
        {
          /* <Button colorScheme="gray" size="sm">
          Cancel
        </Button> */
        }
        <Button
          isLoading={isLoading}
          type="submit"
          form="update_callback"
          size="sm"
        >
          Save
        </Button>
      </ButtonGroup>
    </Box>
  );
};

const WebHook: React.FC = () => {
  const { merchant } = useAppSelector((state) => state.selectedMerchant);
  const { data } = useGetMerchantByIdQuery({
    merchant_id: merchant?.merchant_id!,
  });

  return (
    <VStack className="w-4/5 md:w-full">
      <Stack width="full" alignItems="center" justifyContent="flex-start">
        <Text fontWeight="bold">
          <FormattedMessage id="existing_callback" />
        </Text>
        <Stack
          width={["full", "fit-content"]}
          alignItems="center"
          justifyContent="space-between"
        >
          <Text fontSize="sm" color="#707070" px="4" py="2" className="border">
            {data?.data.callback_url}
          </Text>
          <ModalDisplay
            isCentered
            action={<Button width="fit-content">Update</Button>}
          >
            <WebHookForm
              url={data?.data.callback_url!}
              id={merchant?.merchant_id!}
            />
          </ModalDisplay>
        </Stack>
      </Stack>
    </VStack>
  );
};

export default WebHook;
