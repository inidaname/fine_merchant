/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import React from 'react';

import { useToast } from '@chakra-ui/react';
import { SubmitHandler } from 'react-hook-form';
import { FormattedMessage } from 'react-intl';

import { Box, Button, Heading, HStack, Text, VStack } from '@components';
import { RiAddLine, RiSendPlaneLine } from '@constant/other-icons';
import { useFormatErrorMessages } from '@hooks';
import { useInviteAdminMutation } from '@services/endpoints';
import { useAppSelector } from '@store/store';
import InviteManagerForm from '@templates/forms/invite-manager-form';
import ModalDisplay from '@templates/util/modal-display';

interface Props {
  id?: string;
}

const InviteManagerModal: React.FC<Props> = () => {
  const [sendInvite, { isLoading }] = useInviteAdminMutation();
  const { merchant } = useAppSelector((state) => state.selectedMerchant);
  const { showErrorMessages } = useFormatErrorMessages();
  const toast = useToast();
  const onSubmit: SubmitHandler<{ email: string; role_id: string }> = async (values) => {
    if (!merchant) return;
    try {
      await sendInvite({
        email: values.email,
        merchant_id: merchant?.merchant_id,
        role_id: values.role_id,
      }).unwrap();

      toast({
        status: 'success',
        position: 'top-right',
        description: 'Invitation sent successfully',
      });
    } catch (error) {
      showErrorMessages((error as any).data.message as string);
    }
  };
  return (
    <ModalDisplay
      size="2xl"
      footer={
        <HStack className="w-full" justifyContent="space-between" alignItems="center">
          <Button variant="solid">
            <FormattedMessage id="cancel" />
          </Button>
          <Button
            width="fit-content"
            fontWeight="light"
            form="invite-new-manager-form"
            type="submit"
            isLoading={isLoading}
            loadingText="Sending Invitation"
            rightIcon={<RiSendPlaneLine size="16px" className="lighter" />}
          >
            <FormattedMessage id="send_invite" />
          </Button>
        </HStack>
      }
      action={
        <Button alignSelf="flex-end" width="fit-content" rightIcon={<RiAddLine size="20px" />}>
          <FormattedMessage id="new_manager" />
        </Button>
      }
    >
      <VStack spacing="6">
        <Box color="white" className="bg-brand-900 w-full mt-10 rounded-md py-8 px-4 space-y-2">
          <Heading as="h6" fontSize="lg">
            <FormattedMessage id="invite_new_user" />
          </Heading>
          <Text fontSize="sm" fontWeight="light">
            <FormattedMessage id="invite_instructions" />
          </Text>
          <Text fontSize="sm" fontWeight="light">
            <FormattedMessage id="invite_account" />
          </Text>
        </Box>
        <InviteManagerForm onSubmit={onSubmit} />
      </VStack>
    </ModalDisplay>
  );
};

export default InviteManagerModal;
