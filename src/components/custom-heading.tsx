import React from "react";

import { ChakraHeading } from "@components";
import { inter } from "@constant/font";

type Props = CustomHeadingProps;

export default function CustomHeading({
  fontFamily = inter.style.fontFamily,
  ...props
}: Props) {
  return <ChakraHeading fontFamily={fontFamily} {...props} />;
}
