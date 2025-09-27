"use client";

import React from "react";

import Link from "next/link";
import { FormattedMessage } from "react-intl";

import { Link as ChakraLink, HStack, Text } from "@components";
import { RiArrowLeftSLine } from "@constant/other-icons";
import { useRouter } from "@hooks";

interface Props {
  route?: string;
}

const Back: React.FC<Props> = ({ route }) => {
  const router = useRouter();
  return (
    <HStack
      alignItems="center"
      justifyContent="flex-start"
      className="w-[120px] h-[40px]"
    >
      <RiArrowLeftSLine size="20px" strokeWidth="1px" />
      {route ? (
        <ChakraLink as={Link} href={route} className="py-2 px-1">
          <FormattedMessage id="back" />
        </ChakraLink>
      ) : (
        <Text
          cursor="pointer"
          className="py-2 px-1"
          onClick={() => router.back()}
        >
          <FormattedMessage id="back" />
        </Text>
      )}
    </HStack>
  );
};

export default Back;
