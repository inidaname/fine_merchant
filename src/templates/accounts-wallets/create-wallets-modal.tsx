'use client';

import React from 'react';

import { Box, Button, Divider, HStack, Text } from '@components';
import { RiAddLine } from '@constant/other-icons';
import { useAppSelector } from '@store/store';
import CreateWalletForm from '@templates/forms/create-wallet-form';
import ModalDisplay from '@templates/util/modal-display';

const CreateWalletModal: React.FC = () => {
  const { merchant } = useAppSelector((state) => state.selectedMerchant);
  return (
    <ModalDisplay
      isCentered
      size="2xl"
      header={
        <Text fontWeight="bold" fontSize="md">
          Create New Wallet
        </Text>
      }
      action={
        <Button width="fit-content" rightIcon={<RiAddLine />}>
          Create Wallets
        </Button>
      }
      footer={(onClose) => (
        <HStack width="full" justifyContent="space-between">
          <Button
            width="fit-content"
            colorScheme="gray"
            backgroundColor="whiteAlpha.400"
            borderColor="blackAlpha.800"
            borderWidth="thin"
            fontWeight="thin"
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button fontWeight="thin" form="create-wallet-finance" type="submit" width="fit-content">
            Create Wallet
          </Button>
        </HStack>
      )}
    >
      <Box width="full">
        <CreateWalletForm merchant_id={merchant?.merchant_id ?? ''} />
        <Divider borderColor="blackAlpha.900" my="2" />
      </Box>
    </ModalDisplay>
  );
};

export default CreateWalletModal;
