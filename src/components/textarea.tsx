import React from "react";

import { Controller, FieldValues } from "react-hook-form";
import { FormattedMessage } from "react-intl";

import {
  ChakraTextArea,
  FormControl,
  FormErrorMessage,
  FormHelperText,
  FormLabel,
} from ".";

function Textarea<T extends FieldValues>({
  name,
  label,
  rules,
  control,
  helperText,
  defaultValue,
  ...props
}: TextareaForm<T>) {
  return (
    <Controller
      name={name!}
      control={control}
      rules={rules}
      defaultValue={defaultValue}
      render={({ field, fieldState: { error } }) => (
        <FormControl isInvalid={!!error}>
          {label && (
            <FormLabel className="text-sm font-bold" htmlFor={name}>
              <FormattedMessage id={label} />
            </FormLabel>
          )}
          <ChakraTextArea
            {...field}
            value={field.value ?? ""}
            id={name}
            {...props}
          />
          {helperText && (
            <FormHelperText>
              {!error && <FormattedMessage id={helperText} />}
            </FormHelperText>
          )}
          <FormErrorMessage>
            {error && <FormattedMessage id={error.message} />}
          </FormErrorMessage>
        </FormControl>
      )}
    />
  );
}

export default Textarea;
