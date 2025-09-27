"use client";

import React from "react";

import {
  AlertDialog,
  AlertDialogBody,
  AlertDialogCloseButton,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogOverlay,
} from "@components";
import { useDisclosure } from "@hooks";

interface Props extends Children {
  action: React.ReactElement;
  header?: React.ReactNode | string;
  footer?: (onClose: () => void) => React.ReactNode | string;
  size?: ResponsiveValue;
  className?: string;
}

const AlertDisplay: React.FC<Props> = ({
  action,
  children,
  footer,
  header,
  size = "md",
  className,
}) => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const cancelRef = React.useRef(null);
  return (
    <>
      {React.cloneElement(action, { onClick: onOpen })}
      <AlertDialog
        isCentered
        leastDestructiveRef={cancelRef}
        isOpen={isOpen}
        size={size}
        onClose={onClose}
      >
        <AlertDialogOverlay />
        <AlertDialogContent className={className}>
          <AlertDialogCloseButton />
          {header && <AlertDialogHeader>{header}</AlertDialogHeader>}
          <AlertDialogBody>{children}</AlertDialogBody>
          {footer && <AlertDialogFooter>{footer(onClose)}</AlertDialogFooter>}
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default AlertDisplay;
