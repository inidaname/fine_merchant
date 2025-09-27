'use client';

import React from 'react';

import { Control, Controller, FieldValues, Path, RegisterOptions } from 'react-hook-form';
import { FormattedMessage } from 'react-intl';

import { ChakraInput, FormControl, FormErrorMessage, FormLabel } from '.';

interface Props<T extends FieldValues> extends Omit<CustomInputProps, 'name' | 'defaultValue'> {
  name: Path<T>;
  label?: string;
  control: Control<T>;
  rules?: RegisterOptions<T>;
}

function StaticInput<T extends FieldValues>({ name, label, rules, control, ...props }: Props<T>) {
  return (
    <Controller
      name={name!}
      control={control}
      //defaultValue={"Loading..."}
      rules={rules}
      render={({ field, fieldState: { error } }) => (
        <FormControl isInvalid={!!error}>
          {label && (
            <FormLabel htmlFor={name}>
              <FormattedMessage id={label} />
            </FormLabel>
          )}
          <ChakraInput {...field} id={name} value={field.value} isReadOnly {...props} />
          <FormErrorMessage>{error && error.message}</FormErrorMessage>
        </FormControl>
      )}
    />
  );
}

export default StaticInput;
