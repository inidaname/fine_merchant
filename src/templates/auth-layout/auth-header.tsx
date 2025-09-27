/* eslint-disable react-hooks/exhaustive-deps */
'use client';
import React, { useEffect } from 'react';

import Image from 'next/image';

import { HStack } from '@components';
import { useRouter } from '@hooks';
import { useAppSelector } from '@store/store';

export default function AuthHeader() {
  const { token } = useAppSelector((state) => state.auth);
  const routes = useRouter();

  useEffect(() => {
    if (token) {
      routes.replace('/');
    }
  }, [token]);

  return (
    <HStack width="full">
      <Image src="/assets/logo-white.svg" alt="Finecore Logo" width={140} height={140} />
    </HStack>
  );
}
