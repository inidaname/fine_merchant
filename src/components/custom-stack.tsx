import React from "react";

import { ChakraStack } from "@components";

type Props = CustomStackProps;

const Stack: React.FC<Props> = ({
  flexDirection = ["column", "row"],
  ...props
}) => {
  return <ChakraStack {...props} flexDirection={flexDirection} />;
};

export default Stack;
