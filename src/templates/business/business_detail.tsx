/* eslint-disable @typescript-eslint/no-non-null-asserted-optional-chain */
/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import React, { useEffect } from "react";

import { FormattedMessage } from "react-intl";

import {
  Box,
  Divider,
  Grid,
  GridItem,
  HStack,
  SkeletonText,
  Stack,
  Switch,
  Text,
  VStack,
} from "@components";
import { LIST_SERVICES } from "@constant/list-items";
import { useLazyGetMerchantByIdQuery } from "@services/endpoints";
import { useAppSelector } from "@store/store";

import MerchanAccountDetail from "./merchant-account-detail";
import TopBusinessDetail from "./top-business-detail";

const BusinessDetails: React.FC = () => {
  const { merchant } = useAppSelector((state) => state.selectedMerchant);
  const [getMerchandId, { data, isLoading }] = useLazyGetMerchantByIdQuery();

  useEffect(() => {
    const fetchMerchant = async () => {
      if (merchant) {
        await getMerchandId({ merchant_id: merchant?.merchant_id }).unwrap();
      }
    };

    fetchMerchant();
  }, [merchant]);

  return (
    <VStack
      width="full"
      flex={1}
      spacing={[8, 1]}
      divider={<Divider width="full" />}
    >
      <TopBusinessDetail data={data?.data!} isLoading={isLoading} />
      <Stack width="full" justifyContent="space-around">
        <Box flex="1" height="93px" py="4" className="space-y-2">
          <Text fontWeight="light" fontSize="sm">
            <FormattedMessage id="business_name" />
          </Text>
          <SkeletonText isLoaded={!isLoading} noOfLines={1}>
            <Text fontWeight="bold" fontSize="sm">
              {data?.data.business_name}
            </Text>
          </SkeletonText>
        </Box>
        <Box flex="1" height="93px" py="4" className="space-y-2">
          <Text fontWeight="light" fontSize="sm">
            <FormattedMessage id="business_id" />
          </Text>
          <SkeletonText isLoaded={!isLoading} noOfLines={1}>
            <Text fontWeight="bold" fontSize="sm">
              {data?.data.id}
            </Text>
          </SkeletonText>
        </Box>
        <Box flex="1" height="93px" py="4" className="space-y-2">
          <Text fontWeight="light" fontSize="sm">
            {/* <FormattedMessage id="date_created" /> */}
          </Text>
          <SkeletonText isLoaded={!isLoading} noOfLines={1}>
            <Text fontWeight="bold" fontSize="sm">
              {/* <FormattedDate value={data?.data.created_at} dateStyle="medium" /> */}
            </Text>
          </SkeletonText>
        </Box>
      </Stack>
      <MerchanAccountDetail />

      <Box
        width="full"
        minHeight={["auto", "232px"]}
        py="6"
        className="space-y-6"
      >
        <Box>
          <Text fontWeight="bold">
            <FormattedMessage id="services" />
          </Text>
          <Text fontWeight="light" fontSize="sm">
            <FormattedMessage id="list_service_description" />
          </Text>
        </Box>
        <Grid
          templateColumns={["repeat(1, 1fr)", "repeat(3, 1fr)"]}
          templateRows={["auto", "repeat(2, 1fr)"]}
          gap="4"
        >
          {LIST_SERVICES.map((service) => (
            <GridItem
              as={HStack}
              justifyContent="space-between"
              alignItems="center"
              p="4"
              borderWidth="thin"
              rounded="md"
              key={service.name}
            >
              <Box color={service.isDisabled ? "gray.400" : "blackAlpha.800"}>
                <Text fontWeight="bold" fontSize="sm">
                  <FormattedMessage id={service.name} />
                </Text>
                <Text fontWeight="light" fontSize="sm">
                  <FormattedMessage id={service.description} />
                </Text>
              </Box>
              <Box>
                <Switch
                  colorScheme="green"
                  isChecked={service.isChecked}
                  isDisabled={service.isDisabled}
                  isReadOnly
                />
              </Box>
            </GridItem>
          ))}
        </Grid>
      </Box>
    </VStack>
  );
};

export default BusinessDetails;
