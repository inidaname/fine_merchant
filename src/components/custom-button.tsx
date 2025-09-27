import React from 'react';

import { ChakraButton } from '@components';

type Props = CustomButtonProps;

export default function CustomButton({
  backgroundColor,
  colorScheme = 'brand',
  width = 'full',
  variant,
  ...rest
}: Props) {
  return (
    <ChakraButton
      {...rest}
      width={variant ? undefined : width}
      colorScheme={colorScheme}
      variant={variant}
      backgroundColor={
        backgroundColor ? backgroundColor : colorScheme !== 'brand' ? undefined : 'brand.900'
      }
    />
  );
}
