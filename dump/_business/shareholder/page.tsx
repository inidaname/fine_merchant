'use client';

import React from 'react';

import { NextPage } from 'next';
import { FormProvider, useForm } from 'react-hook-form';
import { FormattedMessage } from 'react-intl';

import { Button, Grid, GridItem } from '@components';
import DataDetails from '@templates/business/data-details';

const data = {
  first_name: 'First name',
  last_name: 'Last Name',
  middle_name: 'Middle Name',
  phone_number: 'Phone Number',
  role: 'Role',
  address: 'Address',
  bvn: 'BVN',
  share_owned: 'Share Owned',
  type_of_id: 'Type of ID',
  file_name: 'File Name',
  nationality: 'Nationality',
  identification_type: 'Identification type',
  date_of_birth: 'Date of birth',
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
