'use client';

import React from 'react';

import { FormattedMessage } from 'react-intl';

import { Box, FormControl, FormLabel, HStack, Image, Input, Text } from '@components';

interface Props<T extends FieldValues> extends Omit<CustomInputProps, 'name' | 'defaultValue'> {
  name: Path<T>;
  label?: string;
  control: Control<T>;
  rules?: RegisterOptions<T>;
  defaultValue?: PathValue<T>;
}

function NigeriaPhoneInput<T extends FieldValues>({ control, name, label }: Props<T>) {
  const countryCode = '+234';

  return (
    <Box>
      <FormControl>
        <FormLabel>
          <FormattedMessage id={label} />
        </FormLabel>
        <HStack spacing={2}>
          <HStack width="24" spacing={1}>
            <Image
              src="https://flagcdn.com/ng.svg"
              alt="Nigeria Flag"
              boxSize="20px"
              borderRadius="full"
            />
            <Text fontSize="sm">{countryCode}</Text>
          </HStack>
          <Input
            placeholder="8123456789"
            type="tel"
            control={control}
            rules={{
              maxLength: { value: 10, message: 'Must be 10 characters or less' },
              pattern: {
                value: /^[1-9][0-9]*$/,
                message: 'No letters, must not start with 0 or +',
              },
            }}
            name={name}
          />
        </HStack>
      </FormControl>
    </Box>
  );
}

export default NigeriaPhoneInput;
