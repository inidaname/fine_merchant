'use client';

import React from 'react';

import { FormProvider, useForm } from 'react-hook-form';
import { FormattedMessage } from 'react-intl';

import { Box, Button, Input, Select } from '@components';
import { RiAddLine } from '@constant/other-icons';
import { useRouter } from '@hooks';

const MerchantStartForm: React.FC = () => {
  const methods = useForm();
  const route = useRouter();
  return (
    <FormProvider {...methods}>
      <Box id="start-merchant" as="form" className="w-4/5 space-y-4" flex={1}>
        <Select label="business_type" control={methods.control} name="business-type">
          <option value="unregistered">Unregistered</option>
          <option value="registered">Registered</option>
        </Select>
        <Input name="rc_number" control={methods.control} label="rc_number" />
      </Box>
      <Button
        onClick={() => route.push('/create-business')}
        width="fit-content"
        alignSelf="flex-end"
        rightIcon={<RiAddLine size="20px" />}
      >
        <FormattedMessage id="new_business" />
      </Button>
    </FormProvider>
  );
};

export default MerchantStartForm;
