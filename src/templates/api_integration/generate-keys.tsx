"use client";

import React, { useEffect, useState } from "react";

import { FormattedMessage } from "react-intl";

import {
  Box,
  Button,
  HStack,
  IconButton,
  Skeleton,
  Stack,
  Text,
  VStack,
} from "@components";
import { RiFileCopyLine } from "@constant/other-icons";
import { useCopyToClipboard, useFormatErrorMessages } from "@hooks";
import {
  useLazyGetBusinessKeysQuery,
  useRegenerateKeyMutation,
} from "@services/endpoints";
import { useAppSelector } from "@store/store";

interface KeysList {
  public: string;
  secret: string;
  environment: "LIVE" | "SANDBOX" | null;
}

const maskKey = (key: string) => "*".repeat(key.length);

const GenerateKeys: React.FC = () => {
  const { copyToClipboard } = useCopyToClipboard(2000);
  const { merchant } = useAppSelector((state) => state.selectedMerchant);
  const [keys, setKeys] = useState<{ LIVE: KeysList[]; SANDBOX: KeysList[] }>({
    LIVE: [],
    SANDBOX: [],
  });
  const [show, setShow] = useState({ LIVE: false, SANDBOX: false });

  const [getKeys, { isLoading: isFetching }] = useLazyGetBusinessKeysQuery();
  const [regenerate, { isLoading }] = useRegenerateKeyMutation();
  const { showErrorMessages } = useFormatErrorMessages();

  const handleRegenerate = async () => {
    try {
      if (merchant) {
        await regenerate({
          merchant_id: merchant.merchant_id,
          environment: "SANDBOX",
        }).unwrap();
      }
    } catch (error) {
      showErrorMessages(error as string);
    }
  };

  const fetchKeys = async () => {
    if (!merchant) return;
    try {
      const response = await getKeys({ merchantId: merchant.merchant_id })
        .unwrap();
      const activeKeys = response.data?.filter((key) => key.is_active) || [];

      const grouped = {
        LIVE: [] as KeysList[],
        SANDBOX: [] as KeysList[],
      };

      activeKeys.forEach((key) => {
        const formatted: KeysList = {
          public: key.public_key,
          secret: key.secret_key,
          environment: key.environment,
        };
        if (key.environment === "LIVE") grouped.LIVE.push(formatted);
        else if (key.environment === "SANDBOX") grouped.SANDBOX.push(formatted);
      });

      setKeys(grouped);
    } catch (error) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      showErrorMessages((error as any)?.data.message as string);
    }
  };

  useEffect(() => {
    fetchKeys();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [merchant]);

  const renderKeySection = (env: "LIVE" | "SANDBOX") => {
    const envLabel = env === "LIVE"
      ? (
        <FormattedMessage
          id="production_keys"
          defaultMessage="Production Keys"
        />
      )
      : <FormattedMessage id="test_keys" defaultMessage="Test Keys" />;

    return (
      <VStack
        className="w-4/5 md:w-full"
        spacing={4}
        borderWidth="1px"
        borderRadius="md"
        p={4}
      >
        <Text fontWeight="bold" fontSize="lg">
          {envLabel}
        </Text>
        {keys[env].map((key, index) => (
          <React.Fragment key={`${env}-${index}`}>
            {["secret", "public"].map((type) => (
              <Stack
                key={type}
                width="full"
                alignItems="flex-start"
                justifyContent="space-between"
                spacing={{ base: 2, md: 4 }}
              >
                <Text
                  fontWeight="semibold"
                  minW={{ base: "unset", md: "100px" }} // 👈 only fix width on desktop
                  mb={{ base: 1, md: 0 }}
                >
                  <FormattedMessage id={`${type}_key`} />
                </Text>

                <Box width="full">
                  <HStack
                    alignItems="center"
                    justifyContent="space-between"
                    width="full"
                    spacing={2}
                  >
                    {isFetching || isLoading
                      ? <Skeleton width="full" height="20px" noOfLines={1} />
                      : (
                        <Text
                          fontSize="sm"
                          color="#707070"
                          px="3"
                          py="2"
                          className="border rounded-md md:w-full w-4/5"
                          overflowX="hidden"
                          whiteSpace="nowrap"
                        >
                          {show[env]
                            ? key[type as keyof KeysList]
                            : maskKey(key[type as keyof KeysList] ?? "")}
                        </Text>
                      )}

                    <IconButton
                      aria-label="copy-key"
                      icon={<RiFileCopyLine size="20px" color="#99A0AE" />}
                      onClick={() =>
                        copyToClipboard(key[type as keyof KeysList] ?? "")}
                    />
                  </HStack>
                </Box>
              </Stack>
            ))}
          </React.Fragment>
        ))}

        {keys[env].length > 0 && (
          <Button
            variant="ghost"
            color="blue.400"
            fontWeight="normal"
            colorScheme="none"
            width="fit-content"
            onClick={() => setShow((prev) => ({ ...prev, [env]: !prev[env] }))}
          >
            {show[env]
              ? <FormattedMessage id="hide_keys" defaultMessage="Hide Keys" />
              : <FormattedMessage id="show_keys" defaultMessage="Show Keys" />}
          </Button>
        )}
      </VStack>
    );
  };

  return (
    <VStack
      className="w-screen md:w-full space-y-6"
      m={0}
      p={6}
      pl={2}
      justifyContent={"flex-start"}
      alignItems={"flex-start"}
    >
      {renderKeySection("LIVE")}
      {renderKeySection("SANDBOX")}

      <Button
        onClick={handleRegenerate}
        variant="ghost"
        color="green.300"
        fontWeight="normal"
        colorScheme="none"
        width="fit-content"
        alignSelf="center"
      >
        <FormattedMessage
          id="regenerate_key"
          defaultMessage="Regenerate Test Key"
        />
      </Button>
    </VStack>
  );
};

export default GenerateKeys;
