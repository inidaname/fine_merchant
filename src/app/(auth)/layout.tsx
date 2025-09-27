/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import React, { useEffect } from 'react';

import { HStack, Spacer, VStack } from '@components';
import { useRouter } from '@hooks';
import { useAppSelector } from '@store/store';
import { AuthFooter, AuthHeader, MidLayout } from '@templates/auth-layout';

export const runtime = 'edge';

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { token } = useAppSelector((state) => state.auth);
  const router = useRouter();

  useEffect(() => {
    if (token !== null) {
      router.replace('/');
    }
  }, [token]);

  // if (token !== null) {
  //   return (
  //     <Center className="w-screen h-screen">
  //       <Spinner w="md" h="md" />
  //     </Center>
  //   );
  // }

  return (
    <HStack backgroundColor="brand.900">
      <VStack
        position="relative"
        py="44px"
        px="41px"
        alignItems="center"
        display={['none', 'flex']}
        justifyContent="space-between"
        backgroundImage={`url("https://finecore.nyc3.cdn.digitaloceanspaces.com/project-assets/auth-layout.svg")`}
        className="h-screen w-1/2"
        backgroundPosition="center"
        backgroundRepeat="no-repeat"
        backgroundSize="cover"
      >
        <AuthHeader />
        <Spacer flex={1} />
        <MidLayout />
        <AuthFooter />
      </VStack>
      <VStack backgroundColor="white" className="min-h-screen w-full md:w-1/2" overflow="scroll">
        <VStack justifyContent="center" my="10" flex={1}>
          <VStack
            spacing="8"
            borderRadius="md"
            className="min-h-[300px] shadow-[0px_0px_12px_0px_rgba(0,0,0,0.1)] w-[430px]"
            bgColor="white"
            p="32px"
            justifyContent="center"
          >
            {children}
          </VStack>
        </VStack>
      </VStack>
    </HStack>
  );
}
