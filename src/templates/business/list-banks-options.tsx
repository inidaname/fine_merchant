'use client';

import React from 'react';

import { useGetBankListQuery } from '@services/endpoints';

const ListBanksOptions: React.FC = () => {
  const { data } = useGetBankListQuery();

  if (data) {
    return data.data.map((bank) => (
      <option key={bank.code} value={bank.code}>
        {bank.name}
      </option>
    ));
  }

  return <option>Select Bank</option>;
};

export default ListBanksOptions;
