'use client';

import React, { useRef } from 'react';

import { Avatar, HStack, SkeletonText, Text } from '@components';
import { ChevronDownIcon } from '@constant/outline-icons';
import { useDisclosure } from '@hooks';
import { useAppSelector } from '@store/store';

import UserProfileDrawer from './user-profile-drawer';

type Props = object;

const UserBox: React.FC<Props> = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const btnRef = useRef<HTMLButtonElement>(null);
  const { user } = useAppSelector((state) => state.auth);

  const handleOpen = () => {
    onOpen();
  };
  return (
    <>
      <HStack
        as="button"
        minWidth="126px"
        height="40px"
        alignItems="center"
        className="border rounded-[10px]"
        gap="6px"
        p="4px"
        onClick={handleOpen}
        ref={btnRef}
      >
        <Avatar width="32px" height="32px" src={user?.first_name} />
        {user === null ? (
          <SkeletonText noOfLines={1} />
        ) : (
          <Text fontSize="smaller">{user.first_name}</Text>
        )}
        <ChevronDownIcon width="20px" height="20px" />
      </HStack>
      {/* {user && ( */}
      <UserProfileDrawer user={user!} isOpen={isOpen} onClose={onClose} ref={btnRef} />
      {/* )} */}
    </>
  );
};

export default UserBox;
