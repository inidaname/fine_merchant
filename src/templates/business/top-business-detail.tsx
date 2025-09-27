"use client";

import React from "react";

// import { Link } from '@chakra-ui/react';
import { Image } from "@chakra-ui/react";

import { Box, Button, Heading, HStack, SkeletonText, Stack } from "@components";
// import { RiSettings2Line } from '@constant/other-icons';
import { useDojahWidget } from "@hooks/useDojahwidget";
import { useVerifyDojaQuery } from "@services/endpoints";
import { useAppSelector } from "@store/store";
import BusinessStatusDisplay from "@templates/util/business-status-display";

import StartKYBModal from "./start-kyb-modal";

interface Props {
  data: Business;
  isLoading: boolean;
}

const TopBusinessDetail: React.FC<Props> = ({ data, isLoading }) => {
  const { merchant } = useAppSelector((state) => state.selectedMerchant);
  const { scriptLoaded } = useDojahWidget({
    merchant_id: merchant?.merchant_id ?? "",
  });
  const {
    isLoading: loading,
    // isSuccess,
    // data: dojah,
  } = useVerifyDojaQuery({
    merchant_id: merchant?.merchant_id ?? "",
  });
  return (
    <Stack
      className="w-full h-[56px] mb-2 space-y-5 md:space-y-0"
      alignItems="flex-start"
      justifyContent="space-between"
    >
      <HStack alignItems="center" className="w-[216px] h-full">
        {data?.logo
          ? (
            <Image
              src={data?.logo}
              width="40px"
              height="40px"
              alt={`${data?.business_name}'s Logo`}
            />
          )
          : <Box className="w-[40px] h-[40px] bg-[#40ADFC] rounded-md"></Box>}
        <Box flex={1}>
          <SkeletonText noOfLines={1} isLoaded={!isLoading}>
            <Heading size="xs" fontWeight="normal">
              {data?.business_name}
            </Heading>
          </SkeletonText>
        </Box>
      </HStack>
      <HStack className="h-full" alignItems="center">
        <BusinessStatusDisplay
          status={loading
            ? "...loading"
            : data?.status === "IN_REVIEW"
            ? "IN REVIEW"
            : data?.status === "Pending"
            ? "Pending"
            : "Verified"}
        />
        {/* <KYBModal /> */}
        {merchant && data?.status !== "Verified" && scriptLoaded && (
          <StartKYBModal
            modalId="kyb-modal"
            handleOpen={(onOpen) => (
              <Button
                width="fit-content"
                borderColor="white"
                borderWidth="thin"
                fontWeight="light"
                rounded="md"
                px="4"
                py="2"
                bgColor="brand.900"
                color="white"
                onClick={onOpen}
              >
                Start Your KYB
              </Button>
            )}
          />
          // <Link
          //   width="fit-content"
          //   borderColor="white"
          //   borderWidth="thin"
          //   fontWeight="light"
          //   rounded="md"
          //   px="4"
          //   py="2"
          //   bgColor="brand.900"
          //   color="white"
          //   href="https://airtable.com/appGFaDGJ9Ae5YAjB/pag2RRDPdWWVi0YKL/form"
          //   target="_blank"
          // >
          //   Verify KYB
          // </Link>
        )}
      </HStack>
    </Stack>
  );
};

export default TopBusinessDetail;
