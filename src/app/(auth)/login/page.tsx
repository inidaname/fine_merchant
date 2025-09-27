"use client";
import React from "react";

import Link from "next/link";
import { FormattedMessage } from "react-intl";

import { Heading, Text, VStack } from "@components";
import LoginForm from "@templates/forms/login-form";

export const runtime = "edge";

export default function Login() {
  return (
    <>
      <VStack justifyContent="center" spacing="2">
        <Heading fontWeight="600" fontSize="x-large">
          <FormattedMessage id="welcome_back" />
        </Heading>
        <Text fontSize="small">
          <FormattedMessage id="use_credential" />
        </Text>
      </VStack>
      <LoginForm />
      <Text fontSize="small" color="#888888">
        <FormattedMessage id="no_account" />{" "}
        <Link className="text-brand-700 underline" href="/register">
          <FormattedMessage id="join_now" />
        </Link>
      </Text>
    </>
  );
}
