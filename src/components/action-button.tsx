import React from 'react';

import { FormattedMessage } from 'react-intl';

import { Box, Button as ChakraButton } from '@components';

type Props = ActionProps;

export default function ActionButton({
  backgroundColor,
  isSuccess,
  colorScheme,
  width,
  variant,
  loadingText,
  successText,
  text,
  ...rest
}: Props) {
  return (
    <Box width={width || 'full'} className="space-y-4">
      <ChakraButton
        {...rest}
        width={width || 'full'}
        colorScheme={isSuccess ? 'green' : colorScheme || 'brand'}
        loadingText={loadingText && <FormattedMessage id={loadingText as string} />}
        variant={variant}
        backgroundColor={
          variant ? backgroundColor : isSuccess ? 'green.500' : backgroundColor || 'brand.900'
        }
      >
        {isSuccess ? <FormattedMessage id={successText} /> : <FormattedMessage id={text} />}
      </ChakraButton>
    </Box>
  );
}
