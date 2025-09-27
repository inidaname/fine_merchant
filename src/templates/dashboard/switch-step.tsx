"use client";

import React from "react";

import { useAppSelector } from "@store/store";

const SwitchStep: React.FC<BusinessLayout & LayoutType> = (props) => {
  const { step } = useAppSelector((state) => state.businessStep);

  if (step === null) {
    return <></>;
  }

  return props[step];
};

export default SwitchStep;
