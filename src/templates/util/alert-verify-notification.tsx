'use client';

import React, { useEffect } from 'react';

import {
  AlertDialog,
  AlertDialogBody,
  AlertDialogCloseButton,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogOverlay,
  Button,
  Divider,
  // Link,
  Text,
} from '@components';
import { useDisclosure } from '@hooks';
// import { useDojahWidget } from '@hooks/useDojahwidget';
import { resetNotification } from '@store/reducers/notify-verify-login';
import { useAppDispatch, useAppSelector } from '@store/store';
import StartKYBModal from '@templates/business/start-kyb-modal';

interface Props {
  children?: null;
}

const AlertVerifyNotification: React.FC<Props> = () => {
  const { shouldNotify } = useAppSelector((state) => state.notifyVerifyLogin);
  // const { merchant } = useAppSelector((state) => state.selectedMerchant);
  const dispatch = useAppDispatch();
  // const { openWidget, scriptLoaded } = useDojahWidget({ merchant_id: merchant?.merchant_id ?? '' });
  const cancelRef = React.useRef(null);
  const { isOpen, onOpen, onClose } = useDisclosure();
  useEffect(() => {
    if (shouldNotify) {
      onOpen();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shouldNotify]);

  const handleClose = () => {
    dispatch(resetNotification());
    onClose();
  };

  const handleWidget = (onOpenModal: () => void) => {
    // openWidget();
    dispatch(resetNotification());

    onOpenModal();
  };

  return (
    <AlertDialog
      isCentered
      leastDestructiveRef={cancelRef}
      isOpen={isOpen}
      size="md"
      onClose={handleClose}
    >
      <AlertDialogOverlay />
      <AlertDialogContent className="space-y-2">
        <AlertDialogCloseButton />
        <AlertDialogHeader textAlign="center" fontSize="md" color="brand.900">
          Welcome to Your Dashboard!
        </AlertDialogHeader>
        <AlertDialogBody className="space-y-1">
          <Text fontSize="sm">We&#39;re excited to have you on board!</Text>
          <Text fontSize="sm">
            You&#39;ll need to <em className="text-green-600 font-medium">verify your business</em>{' '}
            to start transacting.
          </Text>
        </AlertDialogBody>
        <Divider />
        <AlertDialogFooter justifyContent="space-between">
          <Button
            onClick={handleClose}
            colorScheme="gray"
            fontWeight="light"
            size="sm"
            width="fit-content"
          >
            Maybe Later
          </Button>
          <StartKYBModal
            modalId="kyb-modal"
            handleOpen={(onOpen) => (
              <Button
                borderColor="white"
                borderWidth="thin"
                fontWeight="light"
                rounded="md"
                px="4"
                py="2"
                bgColor="brand.900"
                color="white"
                onClick={() => handleWidget(onOpen)}
                width="fit-content"
              >
                Start Your KYB
              </Button>
            )}
          />
          {/* <Link
            width="fit-content"
            borderColor="white"
            borderWidth="thin"
            fontWeight="light"
            rounded="md"
            px="4"
            py="2"
            bgColor="brand.900"
            color="white"
            href="https://airtable.com/appGFaDGJ9Ae5YAjB/pag2RRDPdWWVi0YKL/form"
            target="_blank"
            onClick={handleWidget}
          >
            Get Started
          </Link> */}
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default AlertVerifyNotification;
