"use client";

import React from "react";

import { VStack } from "@components";
import PaymentList from "@templates/payments/payment-link/payment-list";
import Back from "@templates/util/back-btn";

export const runtime = "edge";

export default function PaymentLinks() {
  return (
    <>
      <Back />
      <VStack className="w-full p-8">
        <PaymentList />
      </VStack>
    </>
  );
}
