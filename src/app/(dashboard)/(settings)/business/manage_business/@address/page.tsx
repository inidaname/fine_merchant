import React from 'react';

import { NextPage } from 'next';

import AddMerchantAddressForm from '@templates/forms/add-merchant-address-form';
export const runtime = 'edge';

const Page: NextPage = () => {
  return <AddMerchantAddressForm />;
};

export default Page;
