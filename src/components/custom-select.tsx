"use client";

import React from "react";

import {
  Control,
  Controller,
  FieldValues,
  Path,
  RegisterOptions,
} from "react-hook-form";
import { FormattedMessage } from "react-intl";

import { ChakraSelect, FormControl, FormErrorMessage, FormLabel } from ".";

interface Props<T extends FieldValues>
  extends Omit<CustomSelectProps, "name" | "defaultValue"> {
  name: Path<T>;
  label?: string;
  control: Control<T>;
  rules?: RegisterOptions<T>;
  defaultValue?: PathValue<T>;
}

export default function Select<T extends FieldValues>({
  name,
  label,
  rules,
  control,
  defaultValue,
  ...props
}: Props<T>) {
  return (
    <Controller
      name={name!}
      control={control}
      rules={rules}
      defaultValue={defaultValue}
      render={({ field, fieldState: { error } }) => (
        <FormControl isInvalid={!!error}>
          {label && (
            <FormLabel htmlFor={name}>
              <FormattedMessage id={label} />
            </FormLabel>
          )}
          <ChakraSelect
            {...field}
            id={name}
            value={field.value ?? ""}
            {...props}
          />
          <FormErrorMessage>{error && error.message}</FormErrorMessage>
        </FormControl>
      )}
    />
  );
}
