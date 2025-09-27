"use client";

import React from "react";

import { FormattedMessage } from "react-intl";

import { Heading } from "@components";

interface Props {
  title: string;
}

const PageHeading: React.FC<Props> = ({ title }) => {
  return (
    <Heading fontSize="lg" color="blackAlpha.700" alignSelf="flex-start">
      <FormattedMessage id={title} />
    </Heading>
  );
};

export default PageHeading;
