'use client';

import React from 'react';

import useIdentityPayKYC from 'react-identity-kyc';

import { Button } from '@components';

const PrenblyButton = () => {
  const config = {
    first_name: 'test',
    last_name: 'test',
    email: 'kayode@myidentitypass.com',
    merchant_key: 'sandbox_pk_ld2d978VuffJOF9GHo1lmuiWFdA683xZaLbZLBq',
    user_ref: 'see_something_here',
    is_test: true, //set this to through for a test
    config_id: '9f9adba1-3a02-4e0f-8218-317bf04f6fd4', //optional
    callback: (response: object) => console.log(response),
  };
  const verifyWithIdentity = useIdentityPayKYC(config);

  return <Button onClick={verifyWithIdentity}>Verify</Button>;
};

export default PrenblyButton;
