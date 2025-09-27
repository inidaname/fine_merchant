/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import React from 'react';

import { RiAddLine } from '@remixicon/react';
import { FormattedMessage } from 'react-intl';

import {
  Box,
  Button,
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerOverlay,
  Heading,
  Text,
} from '@components';
import { useDisclosure, useFormatErrorMessages } from '@hooks';
import { useFundWalletMutation } from '@services/endpoints';
import { useAppSelector } from '@store/store';
import FundWalletForm from '@templates/forms/fund-wallet-form';

const FundWalletDrawer: React.FC = () => {
  const { environment } = useAppSelector((state) => state.env_mode);
  const { merchant } = useAppSelector((state) => state.selectedMerchant);
  const [fundWallet] = useFundWalletMutation();
  const { isOpen, onClose } = useDisclosure();
  const { showErrorMessages } = useFormatErrorMessages();

  const handleFundWallet = async () => {
    try {
      if (merchant) await fundWallet(merchant?.merchant_id ?? '').unwrap();
    } catch (error) {
      console.log('error', error);
      showErrorMessages((error as any).data.message);
    }
  };

  return (
    <React.Fragment>
      {environment !== 'LIVE' && (
        <Button
          width="fit-content"
          fontWeight="light"
          colorScheme="green"
          rightIcon={<RiAddLine />}
          size="sm"
          onClick={handleFundWallet}
        >
          <FormattedMessage id="fund_wallet" />
        </Button>
      )}
      <Drawer isOpen={isOpen} placement="right" onClose={onClose} size="md">
        <DrawerOverlay />
        <DrawerContent pt="10" px="6">
          <DrawerCloseButton />
          <DrawerHeader backgroundColor="#41B06E1A" p="6" rounded="md">
            <Heading fontSize="md" textTransform="uppercase" color="brand.900">
              <FormattedMessage id="fund_wallet" />
            </Heading>
          </DrawerHeader>
          <DrawerBody mt="8" p="0" className="space-y-4">
            <Box width="full" className="space-y-3">
              <Text fontSize="md" fontWeight="light">
                <FormattedMessage id="payout_account" />
              </Text>
              <Box width="full" backgroundColor="blackAlpha.200" p="4" rounded="md">
                <Text fontWeight="bold">Finecore</Text>
                <Text fontWeight="light">2132 9088 0032 1312</Text>
              </Box>
            </Box>
            <FundWalletForm />
          </DrawerBody>
          <DrawerFooter justifyContent="space-between">
            <Button colorScheme="gray" onClick={onClose} width="fit-content">
              <FormattedMessage id="cancel" />
            </Button>
            <Button width="fit-content" type="submit" form="fund-wallet-form">
              <FormattedMessage id="make_payment" />
            </Button>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </React.Fragment>
  );
};

export default FundWalletDrawer;
