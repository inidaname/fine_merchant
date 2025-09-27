'use client';

import React from 'react';

import {
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
} from '@components';
import { useDisclosure } from '@hooks';

interface Props extends Children {
  action: React.ReactElement;
  header?: React.ReactNode | string;
  footer?: React.ReactNode | string | ((onClose: () => void) => React.ReactNode);
  size?: ResponsiveValue;
  isCentered?: boolean;
  scrollBehavior?: 'inside' | 'outside';
  closeOnOverlayClick?: boolean;
}

const ModalDisplay: React.FC<Props> = ({
  action,
  children,
  footer,
  header,
  size = 'md',
  isCentered,
  scrollBehavior,
  closeOnOverlayClick = true,
}) => {
  const { isOpen, onOpen, onClose } = useDisclosure();

  return (
    <React.Fragment>
      {React.cloneElement(action, { onClick: onOpen })}
      {isOpen && (
        <Modal
          closeOnOverlayClick={closeOnOverlayClick}
          scrollBehavior={scrollBehavior}
          isCentered={isCentered}
          isOpen={isOpen}
          size={size}
          onClose={onClose}
        >
          <ModalOverlay />
          <ModalContent>
            <ModalCloseButton />
            {header && <ModalHeader>{header}</ModalHeader>}
            <ModalBody>{children}</ModalBody>
            {footer && (
              <ModalFooter>{typeof footer === 'function' ? footer(onClose) : footer}</ModalFooter>
            )}
          </ModalContent>
        </Modal>
      )}
    </React.Fragment>
  );
};

export default ModalDisplay;
