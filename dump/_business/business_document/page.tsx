'use client';

import React from 'react';

import { NextPage } from 'next';
import { FormProvider, useForm } from 'react-hook-form';
import { FormattedMessage } from 'react-intl';

import { Box, Button } from '@components';
import DynamicUpload from '@templates/business/dynamic-upload';
export const runtime = 'edge';

const Slug: NextPage = ({}) => {
  const methods = useForm();

  return (
    <FormProvider {...methods}>
      <Box as="form" className="w-full py-2">
        <DynamicUpload />
        <Box display="flex" mt="8" justifyContent="flex-end">
          <Button type="submit" variant="outline" width="fit-content">
            <FormattedMessage id="save" />
          </Button>
        </Box>
      </Box>
    </FormProvider>
  );
};

export default Slug;
