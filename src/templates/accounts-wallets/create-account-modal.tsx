'use client';

import React, { memo, useState } from 'react';

import {
  Box,
  Button,
  Divider,
  HStack,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Text,
} from '@components';
import { RiAddLine } from '@constant/other-icons';
import { useAppSelector } from '@store/store';
import CreateDynamicAccountForm from '@templates/forms/create-dynamic-account-form';
import CreateStaticAccountForm from '@templates/forms/create-static-account-form';
import ModalDisplay from '@templates/util/modal-display';

const CreateAccountModal: React.FC = () => {
  const [tabIndex, setTabIndex] = useState<number>(0);
  const { merchant } = useAppSelector((state) => state.selectedMerchant);

  return (
    <ModalDisplay
      isCentered
      size="2xl"
      header={
        <Box width="full">
          <Text fontWeight="bold" fontSize="md">
            Create New Account
          </Text>
          <Text fontWeight="normal" fontSize="sm">
            Create static or dynamic account for your clients
          </Text>
        </Box>
      }
      action={
        <Button width="fit-content" rightIcon={<RiAddLine />}>
          Create Accounts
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
          <Button
            fontWeight="thin"
            form={tabIndex === 0 ? 'create-static-account' : 'create-dynamic-account'}
            type="submit"
            width="fit-content"
          >
            Create Account
          </Button>
        </HStack>
      )}
    >
      <Box width="full">
        <Text fontSize="sm" fontWeight="light">
          Account Type
        </Text>
        <Tabs isFitted variant="unstyled" defaultIndex={0} onChange={(index) => setTabIndex(index)}>
          <TabList className="space-x-1">
            <Tab
              _selected={{ bg: '#41B06E1A', borderColor: '#41B06E', borderWidth: '1px' }}
              className="rounded-md border border-gray-200"
              justifyContent="space-between"
              py="3"
            >
              Static
              <Box
                className={`w-3 h-3 border rounded-full ${
                  tabIndex === 0 ? 'border-[#41B06E] bg-brand-900 p-1' : ''
                }`}
              />
            </Tab>
            <Tab
              _selected={{ bg: '#41B06E1A', borderColor: '#41B06E', borderWidth: '1px' }}
              className="rounded-md border border-gray-200"
              justifyContent="space-between"
              py="3"
            >
              Dynamic
              <Box
                className={`w-3 h-3 border rounded-full ${
                  tabIndex === 1 ? 'border-[#41B06E] bg-brand-900 p-1' : ''
                }`}
              />
            </Tab>
          </TabList>
          <Divider colorScheme="blackAlpha" borderColor="blackAlpha.900" my="5" />
          <TabPanels>
            <TabPanel>
              <CreateStaticAccountForm merchant_id={merchant?.merchant_id ?? ''} />
            </TabPanel>
            <TabPanel>
              <CreateDynamicAccountForm merchant_id={merchant?.merchant_id ?? ''} />
            </TabPanel>
          </TabPanels>
        </Tabs>
        <Divider borderColor="blackAlpha.900" my="2" />
      </Box>
    </ModalDisplay>
  );
};

export default memo(CreateAccountModal);
