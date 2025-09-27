"use client";
import React from "react";

import Image from "next/image";

import {
  ChakraInput,
  InputGroup,
  InputLeftElement,
  InputRightElement,
} from "..";
import { MagnifyingGlassIcon } from "@constant/outline-icons";

interface Props extends Omit<CustomInputProps, "name"> {
  withIcon?: boolean;
}

const Search: React.FC<Props> = ({
  type = "search",
  pl,
  pr,
  placeholder = "Search...",
  withIcon,
  ...props
}) => {
  return (
    <InputGroup width={props.width}>
      <InputLeftElement mx="2" width="20px">
        <MagnifyingGlassIcon color="#99A0AE" width="20px" />
      </InputLeftElement>
      <ChakraInput
        {...props}
        pl={pl || "30px"}
        pr={pr || "6"}
        placeholder={placeholder}
        type={type}
      />
      {withIcon && (
        <InputRightElement mr="2">
          <Image
            src="/assets/ctl-1-icon.svg"
            width={90}
            height={90}
            alt="This will show"
          />
        </InputRightElement>
      )}
    </InputGroup>
  );
};

export default Search;
