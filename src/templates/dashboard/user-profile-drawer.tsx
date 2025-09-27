'use client';

import React, { RefObject } from 'react';

import { FocusableElement } from '@chakra-ui/utils';
import { FormattedMessage } from 'react-intl';

import {
  Avatar,
  Box,
  Button,
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerOverlay,
  Heading,
  HStack,
  Spacer,
  // Text,
  VStack,
} from '@components';
import DataDisplay from '@components/util/data-display';
import { useLogout } from '@hooks/useLogout';
import { useAppSelector } from '@store/store';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  user: UserModel;
}

const UserProfileDrawer = React.forwardRef<FocusableElement, Props>(({ isOpen, onClose }, ref) => {
  const { user } = useAppSelector((state) => state.auth);
  const { handleLogout } = useLogout();

  // const { first_name, email, last_name, phone_number } = Object.assign(
  //   user
  // ) as Pick<UserModel, "email" | "first_name" | "last_name" | "phone_number">;
  return (
    <Drawer
      isOpen={isOpen}
      placement="right"
      onClose={onClose}
      finalFocusRef={ref as RefObject<FocusableElement>}
      size="md"
    >
      <DrawerOverlay />
      <DrawerContent>
        <DrawerCloseButton />
        <DrawerBody as={VStack} className="space-y-6">
          <HStack
            alignItems="flex-end"
            className="min-h-98px py-6 bg-[#FAFAFA] px-2 border-b-[#BABABA] border-b-2 border-b w-full justify-between"
          >
            <Avatar size="xl" />
            <Box>
              <Heading fontWeight="500" textTransform="uppercase" fontSize="lg">
                {user?.first_name}
              </Heading>
              {/* <Text fontSize="sm">Admin - Business Manager</Text> */}
            </Box>
            <Spacer />
            {/* <Button
              variant="unstyled"
              backgroundColor="transparent"
              fontSize="xs"
              fontWeight="light"
            >
              <FormattedMessage id="change_password" />
            </Button> */}
          </HStack>

          <VStack className="w-full flex-1">
            <HStack className="w-full justify-between">
              <Heading fontWeight="500" textTransform="uppercase" fontSize="xs">
                <FormattedMessage id="personal_information" />
              </Heading>
              <Button
                variant="outline"
                color="brand.900"
                onClick={handleLogout}
                backgroundColor="transparent"
                width="103px"
                size="xs"
              >
                <FormattedMessage id="logout" />
              </Button>
            </HStack>
            <DataDisplay
              data={{
                first_name: user?.first_name,
                last_name: user?.last_name,
                email: user?.email,
                phone_number: user?.phone_number,
              }}
            />
          </VStack>
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  );
});

UserProfileDrawer.displayName = 'UserDrawer';

export default UserProfileDrawer;

// const userData = {
//   first_name: "John",
//   last_name: "Doe",
//   id: 12345,
//   phone_number: "+1234567890",
//   email: "john.doe@example.com",
//   role: "Business Manager",
// };
