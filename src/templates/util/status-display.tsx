"use client";

import React, { memo } from "react";

import { ThemeComponentProps } from "@chakra-ui/react";
import {
  RemixiconComponentType,
  RiCheckLine,
  RiErrorWarningLine,
  RiLoaderLine,
  RiTimeLine,
} from "@remixicon/react";

import { Tag, TagLabel, TagRightIcon } from "@components";

interface Props {
  status: "verified" | "rejected" | "pending" | "in_review";
}

const StatusDisplay: React.FC<Props> = ({ status }) => {
  let colorScheme: ThemeComponentProps["colorScheme"];
  let icon: RemixiconComponentType;

  switch (status.toLowerCase()) {
    case "verified":
      colorScheme = "green";
      icon = RiCheckLine;
      break;
    case "pending":
      colorScheme = "orange";
      icon = RiTimeLine;
      break;
    case "in_review":
      colorScheme = "blue";
      icon = RiLoaderLine;
      break;
    case "rejected":
      colorScheme = "red";
      icon = RiErrorWarningLine;
      break;
    default:
      colorScheme = "gray";
      icon = RiErrorWarningLine;
  }

  return (
    <Tag size="md" px="2" py="2" variant="subtle" colorScheme={colorScheme}>
      <TagLabel fontSize="sm">
        {status.toLowerCase() === "in_review" ? "In Review" : status}
      </TagLabel>
      <TagRightIcon as={icon} boxSize="20px" />
    </Tag>
  );
};

export default memo<Props>(StatusDisplay);
