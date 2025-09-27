"use client";

import React from "react";

import { Grid } from "@components";

import ServiceList from "./list-service-activities";

interface Props {
  id?: string;
}

const ServiceGrids: React.FC<Props> = () => {
  const serviceList = [
    "payments",
    "loans",
    "investments",
    "accounts_wallets",
    "complaince",
    "cards",
  ];
  return (
    <Grid
      templateColumns="repeat(3, 1fr)"
      templateRows="repeat(2, 1fr)"
      className="w-full"
      my="4"
      gap="4"
      flex={1}
    >
      {serviceList.map((service) => (
        <ServiceList key={service} title={service} />
      ))}
    </Grid>
  );
};

export default ServiceGrids;
