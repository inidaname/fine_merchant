import React from "react";

import { ChakraText } from "@components";
import { inter } from "@constant/font";

type Props = CustomTextProps;

export default function CustomText({
  fontFamily = inter.style.fontFamily,
  ...props
}: Props) {
  return <ChakraText fontFamily={fontFamily} {...props} />;
}
