'use client';

import React from 'react';

import { FormattedMessage } from 'react-intl';

import { Box, Button, Divider, Heading, HStack, Text, VStack } from '@components';
// import { RiEdit2Line, RiPrinterLine } from '@constant/other-icons';
import ModalDisplay from '@templates/util/modal-display';

import KYBContent from './kyb-content';

interface Props {
  value?: string;
}

const KYBModal: React.FC<Props> = () => {
  return (
    <ModalDisplay
      scrollBehavior="inside"
      closeOnOverlayClick={false}
      size="full"
      header={
        <Box width="full" height="84px" mt="6" className="bg-[#41B06E1A] rounded-md" py="6" px="8">
          <Heading fontSize="md" textTransform="uppercase" fontWeight="bold" color="brand.900">
            <FormattedMessage id="business_document" />
          </Heading>
          <Text fontSize="sm" fontWeight="light">
            <FormattedMessage id="find_business_detail" />
          </Text>
        </Box>
      }
      footer={(onClose) => (
        <VStack width="full" py="2">
          <Divider borderColor="blackAlpha.500" />
          <Button alignSelf="flex-end" width="fit" onClick={onClose}>
            Close
          </Button>
        </VStack>
      )}
      action={
        <Button
          width="fit-content"
          colorScheme="gray"
          bgColor="white"
          borderColor="blackAlpha.900"
          borderWidth="thin"
          fontWeight="light"
        >
          <FormattedMessage id="view_kyb" />
        </Button>
      }
    >
      <VStack width="full" spacing="10" divider={<Divider />}>
        <HStack width="full" justifyContent="flex-end" alignItems="center">
          {/* <Button
            colorScheme="none"
            backgroundColor="blackAlpha.200"
            color="blackAlpha.900"
            fontWeight="light"
            fontSize="sm"
            leftIcon={<RiPrinterLine fontWeight="light" size="20px" />}
            width="fit-content"
          >
            Print
          </Button>
          <Button
            colorScheme="whiteAlpha"
            backgroundColor="whiteAlpha.400"
            color="blackAlpha.900"
            fontWeight="light"
            fontSize="sm"
            leftIcon={<RiEdit2Line fontWeight="light" size="20px" />}
            width="fit-content"
          >
            Update Business
          </Button> */}
        </HStack>
        <VStack width="full" spacing="8">
          <KYBContent />
        </VStack>
      </VStack>
    </ModalDisplay>
  );
};

export default KYBModal;
