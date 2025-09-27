'use client';

import React from 'react';

import { Box, Divider, HStack, VStack } from '@components';
// import { useAppSelector } from '@store/store';
import OnboardingFooter from '@templates/dashboard/onboarding-footer';
import OnboardingSteps from '@templates/dashboard/onboarding-steps';
import SwitchStep from '@templates/dashboard/switch-step';
import TopSectionLayout from '@templates/util/top-section-layout';

export const runtime = 'edge';

export default function ManageBusinessLayout(props: BusinessLayout & LayoutType) {
  // const { merchant } = useAppSelector((state) => state.selectedMerchant);
  // useEffect(() => {
  //   const script = document.createElement('script');
  //   script.src = 'https://widget.dojah.io/websdk.js';
  //   script.defer = true;
  //   document.body.appendChild(script);

  //   return () => {
  //     document.body.removeChild(script);
  //   };
  // }, []);

  return (
    <VStack divider={<Divider orientation="horizontal" />} className="w-full p-2">
      <TopSectionLayout heading="business_onboarding" subHeading="onboarding_instruction" />

      <HStack
        position="relative"
        alignItems="flex-start"
        justifyContent="flex-start"
        className="w-full mt-6"
        spacing="6"
      >
        {/* Uncomment sections as needed */}
        <OnboardingSteps />
        <VStack divider={<Divider orientation="horizontal" pt="2" mt="2" />} flex={1}>
          <Box
            flex={1}
            width="full"
            maxHeight="490px"
            minHeight="490px"
            pb="10"
            css={{
              '&::-webkit-scrollbar': {
                display: 'none',
              },
              '-ms-overflow-style': 'none',
              'scrollbar-width': 'none',
            }}
            overflowY="scroll"
          >
            <SwitchStep {...props} />
          </Box>
          <OnboardingFooter />
        </VStack>
      </HStack>

      {/* Dojah Button */}
      {/* <div className="mt-4">
        {React.createElement('dojah-button', {
          widgetId: '67d1633cfe4476d23aaa5932',
          text: 'Verify With Dojah',
          textColor: '#FFFFFF',
          backgroundColor: '#3977de',
        })}
      </div> */}
    </VStack>
  );
}
