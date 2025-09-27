/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import React, { useEffect, useState } from "react";

import { Checkbox, Spacer, useToast } from "@chakra-ui/react";

import {
  Box,
  Button,
  Divider,
  Heading,
  HStack,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Text,
} from "@components";
import { RiArrowRightLine } from "@constant/other-icons";
import { useDisclosure, useFormatErrorMessages } from "@hooks";
import {
  useAddMarchantShareholderKYBMutation,
  useLazyGetMerchantByIdQuery,
  useStartKYBMutation,
} from "@services/endpoints";
import { useAppSelector } from "@store/store";
import KYBForm from "@templates/forms/kyb-form";

import PrivacyModal from "./privacy-modal";

type Step = "shareholder" | "business";

interface Props {
  handleOpen: (onOpen: () => void) => void;
  modalId?: string;
}

const StartKYBModal: React.FC<Props> = ({ handleOpen, modalId }) => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [steps, setStep] = useState<Step>("shareholder");
  const [startKYB, { isLoading }] = useStartKYBMutation();
  const [addShareholder, { isLoading: adding }] =
    useAddMarchantShareholderKYBMutation();
  const { merchant } = useAppSelector((state) => state.selectedMerchant);
  const [getMerchant, { data }] = useLazyGetMerchantByIdQuery();

  const { showErrorMessages } = useFormatErrorMessages();
  const toast = useToast();

  useEffect(() => {
    const getDetail = async (merchant_id: string) => {
      const detail = await getMerchant({ merchant_id }).unwrap();
      if (
        detail.data.required_shareholders <= detail.data.submitted_shareholders
      ) {
        setStep("business");
      }
    };

    if (merchant) {
      getDetail(merchant.merchant_id);
    }
  }, [merchant]);

  const handleClose = async (kybForm: KYBFormField) => {
    try {
      if (steps === "business" && merchant) {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { business_info } = kybForm;
        const kyb = await startKYB({
          ...business_info,
          merchant_id: merchant.merchant_id,
        }).unwrap();
        toast({
          position: "top-right",
          status: "success",
          description: "KYB Submitted",
        });
        console.log("kyb", kyb);
        onClose();
      }

      if (steps === "shareholder" && merchant) {
        const { shareholder } = kybForm;
        const sharekyb = await addShareholder({
          ...shareholder,
          merchantId: merchant.merchant_id,
        }).unwrap();
        console.log("sharekyb", sharekyb);
        setStep("business");
      }
    } catch (error) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      showErrorMessages((error as any)?.data.message ?? "");
    }
  };
  return (
    <>
      {handleOpen(onOpen)}
      <Modal id={modalId} onClose={onClose} size="lg" isOpen={isOpen}>
        <ModalOverlay />
        <ModalContent p="4">
          <ModalCloseButton />
          <ModalHeader>
            <Heading as="h4" fontSize="lg">
              Business Onboarding
            </Heading>
            <Text fontSize="sm" fontWeight="light">
              Complete all sections of the form accurately.
            </Text>
            <Box width="full" mt="3">
              <HStack spacing="2" width="full">
                <Box flex={1} h="1.5" rounded="md" bgColor="#FF9F29"></Box>
                <Box
                  flex={1}
                  h="1.5"
                  rounded="md"
                  bgColor={steps === "business" ? "#FF9F29" : "blackAlpha.200"}
                >
                </Box>
              </HStack>
              <HStack spacing="2" width="full" justifyContent="space-between">
                <Text fontSize="sm" fontWeight="thin">
                  {steps === "shareholder"
                    ? <>Shareholder or business owner&apos;s Information</>
                    : (
                      "Business Information"
                    )}
                </Text>
                <Text fontSize="sm" fontWeight="thin">
                  {steps === "shareholder" ? "1/2" : "2/2"}
                </Text>
              </HStack>
            </Box>
          </ModalHeader>
          <Divider />
          <ModalBody>
            <KYBForm steps={steps} onClose={handleClose} />
            <Checkbox my="4">
              <Text fontSize="sm" fontWeight="light">
                By checking this box, I confirm that I have read, understood,
                and agree to the terms outlined in the <PrivacyModal />
              </Text>
            </Checkbox>
          </ModalBody>
          <Divider />
          <ModalFooter justifyContent="space-between">
            {steps === "shareholder"
              ? (
                <>
                  <Button
                    colorScheme="gray"
                    onClick={onClose}
                    fontWeight="light"
                    width="fit-content"
                  >
                    Cancel
                  </Button>
                  <Button
                    rightIcon={<RiArrowRightLine />}
                    fontWeight="light"
                    width="fit-content"
                    form="shareholder-form-prembly"
                    type="submit"
                    isLoading={adding}
                  >
                    Next
                  </Button>
                </>
              )
              : (
                <>
                  {data?.data && data?.data.required_shareholders >=
                      data?.data.submitted_shareholders
                    ? (
                      <Button
                        onClick={() => {
                          if (
                            data?.data.required_shareholders >=
                              data?.data.submitted_shareholders
                          ) {
                            setStep("shareholder");
                          }
                        }}
                        colorScheme="gray"
                        fontWeight="light"
                        width="fit-content"
                      >
                        Previous
                      </Button>
                    )
                    : <Spacer />}
                  <Button
                    rightIcon={<RiArrowRightLine />}
                    type="submit"
                    isLoading={isLoading}
                    loadingText="Submitting KYB"
                    fontWeight="light"
                    form="business-form-prembly"
                    width="fit-content"
                  >
                    Submit
                  </Button>
                </>
              )}
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
};

export default StartKYBModal;
