'use client';

import React from 'react';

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
  // Text,
} from '@components';
import { useDisclosure } from '@hooks';
import { useAppSelector } from '@store/store';
import SendMoneyForm from '@templates/forms/send-money-form';
//import { Label } from 'recharts';

const SendMoneyDrawer: React.FC = () => {
  const { isOpen, onClose, onOpen } = useDisclosure();
  const { status } = useAppSelector((state) => state.sendMoney);

  return (
    <React.Fragment>
      <Button
        width="fit-content"
        onClick={onOpen}
        variant="outline"
        backgroundColor="unset"
        fontWeight="light"
        size="sm"
      >
        <FormattedMessage id="withdraw" defaultMessage="Withdraw" />
      </Button>
      <Drawer isOpen={isOpen} placement="right" onClose={onClose} size="md">
        <DrawerOverlay />
        <DrawerContent pt="10" px="6">
          <DrawerCloseButton />
          <DrawerHeader backgroundColor="#41B06E1A" p="6" rounded="md">
            <Heading fontSize="md" textTransform="uppercase" color="brand.900">
              <FormattedMessage id="send_money" />
            </Heading>
          </DrawerHeader>
          <DrawerBody mt="8" p="0" className="space-y-4 flex flex-col">
            <SendMoneyForm />
            <Box
              bgColor={
                status === 'loading' ? 'orange.600' : status === 'error' ? 'red.600' : 'brand.600'
              }
              flex={1}
            ></Box>
          </DrawerBody>
          <DrawerFooter justifyContent="space-between">
            <Button colorScheme="gray" onClick={onClose} width="fit-content">
              <FormattedMessage id="cancel" />
            </Button>
            <Button width="fit-content" type="submit" form="send-money-form">
              <FormattedMessage id="make_payment" />
            </Button>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </React.Fragment>
  );
};

export default SendMoneyDrawer;
