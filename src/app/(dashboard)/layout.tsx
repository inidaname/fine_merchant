/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import React, { useEffect } from 'react';

import { Center, Spinner } from '@components';
import { useRouter } from '@hooks';
import { useAppSelector } from '@store/store';

export const runtime = 'edge';

export default function RootDashboardLayout({ children }: LayoutType) {
  const { token } = useAppSelector((state) => state.auth);
  const routes = useRouter();
  useEffect(() => {
    if (!token) {
      routes.replace('/login');
    }
  }, [token]);

  if (!token) {
    return (
      <Center className="h-screen">
        <Spinner width="md" height="md" />
      </Center>
    );
  }

  return children;
}
