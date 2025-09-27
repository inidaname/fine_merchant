'use client';

import React from 'react';

import { FormattedMessage } from 'react-intl';

import {
  Box,
  Button,
  Divider,
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  // DrawerFooter,
  DrawerHeader,
  DrawerOverlay,
  Heading,
  HStack,
  Text,
} from '@components';
import { useDisclosure } from '@hooks';

const RefundDrawer: React.FC = () => {
  const { isOpen, onClose, onOpen } = useDisclosure();
  return (
    <HStack flex={1} justifyContent="flex-end">
      <Button width="fit-content" onClick={onOpen}>
        <FormattedMessage id="request_refund" />
      </Button>
      <Drawer size="md" isOpen={isOpen} onClose={onClose}>
        <DrawerOverlay />
        <DrawerContent py="10" px="5" className="space-y-2">
          <DrawerCloseButton />
          <DrawerHeader py="6" backgroundColor="#41B06E1A">
            <Heading fontSize="md" textTransform="uppercase">
              <FormattedMessage id="request_refund" />
            </Heading>
            <Text fontWeight="light" fontSize="sm">
              <FormattedMessage id="request_refund_description" />
            </Text>
          </DrawerHeader>
          <DrawerBody p="0" py="4">
            <Box>
              <Text fontSize="sm">
                <FormattedMessage
                  id="request_refund_info"
                  values={{ b: (chunks) => <b>{chunks}</b> }}
                />
              </Text>
              <Divider mt="2" />
            </Box>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </HStack>
  );
};

export default RefundDrawer;
