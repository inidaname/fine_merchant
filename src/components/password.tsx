"use client";

import React, { useState } from "react";

import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/outline";
import {
  Control,
  Controller,
  FieldValues,
  Path,
  RegisterOptions,
  // useController,
} from "react-hook-form";
import { FormattedMessage } from "react-intl";

import { useColorModeValue } from "@hooks";

import {
  ChakraInput,
  ChakraInputGroup,
  FormControl,
  FormErrorMessage,
  FormHelperText,
  FormLabel,
  IconButton,
  InputRightElement,
} from ".";

interface Props<T extends FieldValues> extends Omit<CustomInputProps, "name"> {
  name: Path<T>;
  label?: string;
  helperText?: string;
  control: Control<T>;
  rules?: RegisterOptions<T>;
}

function PasswordField<T extends FieldValues>({
  name,
  label,
  control,
  rules,
  placeholder = "Enter password",
  helperText,
  ...props
}: Props<T>) {
  const [show, setShow] = useState(false);
  const handleClick = () => setShow(!show);

  // const {
  //   field,
  //   fieldState: { error },
  // } = useController({
  //   name,
  //   control,
  //   rules,
  // });

  const iconColor = useColorModeValue("gray.600", "gray.300");

  return (
    <Controller
      name={name!}
      control={control}
      // defaultValue={defaultValue}
      rules={rules}
      render={({ field, fieldState: { error } }) => (
        <FormControl isInvalid={!!error}>
          {label && (
            <FormLabel className="text-sm font-bold" htmlFor={name}>
              <FormattedMessage id={label} />
            </FormLabel>
          )}
          <ChakraInputGroup size="md">
            <ChakraInput
              {...field}
              id={name}
              pr="4.5rem"
              value={field.value ?? ""}
              type={show ? "text" : "password"}
              placeholder={placeholder}
              {...props}
            />
            <InputRightElement width="4.5rem">
              <IconButton
                aria-label="button"
                icon={
                  show ? (
                    <EyeSlashIcon className={`size-4 ${iconColor}`} />
                  ) : (
                    <EyeIcon className={`size-4 ${iconColor}`} />
                  )
                }
                h="1.75rem"
                size="sm"
                variant="ghost"
                onClick={handleClick}
              />
            </InputRightElement>
          </ChakraInputGroup>
          {helperText && (
            <FormHelperText>
              {!error && <FormattedMessage id={helperText} />}
            </FormHelperText>
          )}
          <FormErrorMessage>{error && error.message}</FormErrorMessage>
        </FormControl>
      )}
    />
  );
}

export default PasswordField;
