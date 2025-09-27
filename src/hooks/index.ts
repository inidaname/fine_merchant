/* eslint-disable prefer-const */
import { useCallback, useState } from 'react';

import { useToast } from '@chakra-ui/react';

import { SIDESTEPS } from '@constant/list-items';
import { clearDetail } from '@store/reducers/business-detail';
import { clearStep, setStep } from '@store/reducers/business-steps-slice';
import { clearFilledSteps } from '@store/reducers/form-filled-steps';
import { clearValidation } from '@store/reducers/form-validation-slice';
import { clearFormData } from '@store/reducers/formdata-slice';
import { useAppDispatch, useAppSelector } from '@store/store';

export { useBoolean, useDisclosure, useColorModeValue } from '@chakra-ui/react';
export { usePathname, useRouter, useParams, useSearchParams } from 'next/navigation';

export const useStepNavigation: UseStepType = (initialStep) => {
  const dispatch = useAppDispatch();
  const { business_type } = useAppSelector((state) => state.businessType);

  const filteredSIDESTEPS =
    business_type === 'unregistered'
      ? SIDESTEPS.filter((step) => step !== 'shareholder')
      : SIDESTEPS;

  const getNextStep: GetStepAction = (currentStep) => {
    const currentIndex = filteredSIDESTEPS.indexOf(currentStep);
    return currentIndex >= 0 && currentIndex < filteredSIDESTEPS.length - 1
      ? filteredSIDESTEPS[currentIndex + 1]
      : null;
  };

  const getPreviousStep: GetStepAction = (currentStep) => {
    const currentIndex = filteredSIDESTEPS.indexOf(currentStep);
    return currentIndex > 0 ? filteredSIDESTEPS[currentIndex - 1] : null;
  };

  const nextStep = useCallback(() => {
    const currentIndex = filteredSIDESTEPS.indexOf(initialStep);
    if (currentIndex >= 0 && currentIndex < filteredSIDESTEPS.length - 1) {
      const next = filteredSIDESTEPS[currentIndex + 1];
      const previous = filteredSIDESTEPS[currentIndex];
      dispatch(setStep({ step: next, next: getNextStep(next), previous }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialStep]);

  const previousStep = useCallback(() => {
    const currentIndex = filteredSIDESTEPS.indexOf(initialStep);
    if (currentIndex > 0) {
      const previous = filteredSIDESTEPS[currentIndex - 1];
      const next = filteredSIDESTEPS[currentIndex];
      dispatch(setStep({ step: previous, next, previous: getPreviousStep(previous) }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialStep]);

  return { step: initialStep, nextStep, previousStep };
};

interface UseStepNavigation {
  step: keyof BusinessLayout;
  nextStep: () => void;
  previousStep: () => void;
}

type UseStepType = (initialStep: keyof BusinessLayout) => UseStepNavigation;
type GetStepAction = (currentStep: keyof BusinessLayout) => keyof BusinessLayout | null;

export const useClearMerchantForm = () => {
  const dispatch = useAppDispatch();

  const handleClear = async () => {
    dispatch(clearFormData());
    dispatch(clearDetail());
    dispatch(clearFilledSteps());
    dispatch(clearValidation());
    dispatch(clearStep());
  };

  return { handleClear };
};

export const useCopyToClipboard = (resetDuration = 2000) => {
  const [isCopied, setIsCopied] = useState(false);

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), resetDuration);
    } catch (err) {
      console.error('Failed to copy text:', err);
      setIsCopied(false);
    }
  };

  return { isCopied, copyToClipboard };
};

export const useFormatErrorMessages = () => {
  const toast = useToast();

  const formatErrorMessages = (errorString: string) => {
    return errorString
      .replace(/\.$/, '') // Remove trailing periods
      .split(/[;\.]/) // Split by semicolon or period
      .map((msg) => {
        let [field, message] = msg.split(':');
        if (!field || !message) return msg;

        // Remove 'pgtype' and trim spaces
        message = message.replace(/\bpgtype\b/gi, '').trim();

        // Replace "non-empty" with a more human-friendly message
        message = message.replace(/\bnon-empty\b/gi, 'is required');

        const formattedField = field
          .trim()
          .split('_')
          .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
          .join(' ');

        return `${formattedField}: ${message}`;
      })
      .filter(Boolean);
  };

  const showErrorMessages = (errorString: string) => {
    const messages = formatErrorMessages(errorString);
    messages.forEach((message) => {
      toast({
        title: 'Error',
        description: message,
        status: 'error',
        duration: 5000,
        isClosable: true,
        position: 'top-right',
      });
    });
  };

  return { formatErrorMessages, showErrorMessages };
};
