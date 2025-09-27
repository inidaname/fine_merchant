/* eslint-disable @typescript-eslint/no-unused-vars */
'use client';

import React from 'react';

import { FormattedMessage } from 'react-intl';

import { Button, ButtonGroup, HStack } from '@components';
import {
  RiArrowLeftSLine,
  RiArrowRightSLine,
  RiCheckLine,
  RiCloseLine,
} from '@constant/other-icons';
import { useRouter, useStepNavigation } from '@hooks';
import { useAppSelector } from '@store/store';

const OnboardingFooter: React.FC = () => {
  const { step } = useAppSelector((state) => state.businessStep);
  const { isLoading } = useAppSelector((state) => state.formLoading);
  const { previousStep } = useStepNavigation(step!);
  const route = useRouter();

  return (
    <HStack className="w-full p-2" justifyContent="space-between">
      <Button
        variant="ghost"
        color="red.500"
        fontWeight="light"
        colorScheme="none"
        onClick={() => route.push('/business')}
        leftIcon={<RiCloseLine color="#0E121B" size="20px" />}
      >
        <FormattedMessage id="exit_onboarding" />
      </Button>

      <ButtonGroup spacing="4">
        {step !== 'business_details' && (
          <Button
            variant="outline"
            backgroundColor="transparent"
            width="fit-content"
            onClick={() => previousStep()}
            leftIcon={<RiArrowLeftSLine size="20px" />}
          >
            <FormattedMessage id="previous" />
          </Button>
        )}
        {step && (
          <Button
            type="submit"
            form={step}
            isLoading={isLoading}
            width="fit-content"
            rightIcon={
              step !== 'business_document' ? (
                <RiArrowRightSLine size="20px" />
              ) : (
                <RiCheckLine size="20px" />
              )
            }
          >
            {step !== 'business_document' ? (
              <FormattedMessage id="next" />
            ) : (
              <FormattedMessage id="submit" />
            )}
          </Button>
        )}
      </ButtonGroup>
    </HStack>
  );
};

export default OnboardingFooter;
