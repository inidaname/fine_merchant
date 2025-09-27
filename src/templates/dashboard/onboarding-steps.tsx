'use client';

import React, { useEffect, useState } from 'react';

import { FormattedMessage } from 'react-intl';

import { HStack, Text, VStack } from '@components';
import { SIDESTEPS } from '@constant/list-items';
import { RiArrowRightSLine, RiCheckboxCircleFill } from '@constant/other-icons';
import { setStep } from '@store/reducers/business-steps-slice';
import { useAppDispatch, useAppSelector } from '@store/store';

const OnboardingSteps: React.FC = () => {
  const dispatch = useAppDispatch();
  const [filterSteps, setFilterSteps] = useState(SIDESTEPS);
  const { step } = useAppSelector((state) => state.businessStep);
  const { filledSteps } = useAppSelector((state) => state.filledSteps);
  const { business_type } = useAppSelector((state) => state.businessType);

  useEffect(() => {
    if (business_type === 'unregistered') {
      setFilterSteps((state) => state.filter((item) => item !== 'shareholder'));
    } else {
      setFilterSteps(SIDESTEPS);
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [business_type]);

  useEffect(() => {
    if (step === null) {
      dispatch(setStep({ step: 'business_details', next: 'address', previous: null }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  return (
    <VStack className="w-[240px]" justifyContent="space-around" alignItems="flex-start" spacing="2">
      {filterSteps.map((steps, index) => (
        <HStack
          // as="button"
          key={steps}
          className={`w-full rounded-md ${steps === step ? '' : 'bg-slate-200/40'}`}
          justifyContent="space-between"
          alignItems="center"
          spacing="3"
          p="2"
          // cursor="pointer"
          // onClick={() => disptachSteps(steps)}
        >
          {(!filledSteps.includes(steps) || steps === step) && (
            <Text
              bgColor={steps === step ? 'accent.300' : 'white'}
              fontSize="x-small"
              textAlign="center"
              verticalAlign="center"
              lineHeight="20px"
              color={steps === step ? 'white' : 'black'}
              width="20px"
              height="20px"
              rounded="full"
            >
              {index + 1}
            </Text>
          )}{' '}
          {filledSteps.includes(steps) && steps !== step && (
            <RiCheckboxCircleFill color="#41B06E" />
          )}
          <Text fontSize="14px" textAlign="left" flex={1}>
            <FormattedMessage id={steps} />
          </Text>
          {steps === step && <RiArrowRightSLine size="20px" />}
        </HStack>
      ))}
    </VStack>
  );
};

export default OnboardingSteps;
