import React from 'react';

import { NextPage } from 'next';

import AddMerchantShareholderForm from '@templates/forms/add-merchant-shareholder-form';
export const runtime = 'edge';

const Page: NextPage = () => <AddMerchantShareholderForm />;

export default Page;
