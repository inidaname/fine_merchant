'use client';

import React from 'react';

import { NextPage } from 'next';
import { FormProvider, useForm } from 'react-hook-form';
import { FormattedMessage } from 'react-intl';

import { Button, Grid, GridItem } from '@components';
import DataDetails from '@templates/business/data-details';

const data = {
  house_number: 'House Number',
  street_name: 'Street Name',
  country: 'Country',
  nearest_email: 'Nearest Landmark',
  state: 'State',
  local_governemt: 'Local Government',
  city: 'City',
  lcda: 'LCDA',
};

export const runtime = 'edge';

const Slug: NextPage = () => {
  const methods = useForm();

  return (
    <FormProvider {...methods}>
      <Grid
        as="form"
        templateColumns={['repeat(1, 1fr)', 'repeat(2, 1fr)']}
        columnGap="4"
        rowGap="3"
        className="w-full py-2"
      >
        <DataDetails editable data={data} control={methods.control} />
        <GridItem display="flex" mt="8" justifyContent="flex-end" colSpan={[1, 2]}>
          <Button type="submit" variant="outline" width="fit-content">
            <FormattedMessage id="save" />
          </Button>
        </GridItem>
      </Grid>
    </FormProvider>
  );
};

export default Slug;
