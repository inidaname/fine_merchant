"use client";

import React, { useEffect } from "react";

import { FormattedMessage } from "react-intl";

import {
  Box,
  Divider,
  HStack,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Text,
} from "@components";
import { CheckIcon, ChevronDownIcon } from "@constant/outline-icons";
import {
  useGetMerchantsQuery,
  useLazyGetMerchantByIdQuery,
} from "@services/endpoints";
import { setNotification } from "@store/reducers/notify-verify-login";
import { setSelectedMerchant } from "@store/reducers/set-merchant-slice";
// import { setEnvState } from '@store/reducers/switch-live';
import { useAppDispatch, useAppSelector } from "@store/store";

const OrgsList: React.FC = () => {
  const { data } = useGetMerchantsQuery();
  const [getMerchant] = useLazyGetMerchantByIdQuery();
  const { merchant } = useAppSelector((state) => state.selectedMerchant);
  const { isJustLoggedIn, shouldNotify } = useAppSelector((state) =>
    state.notifyVerifyLogin
  );
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (merchant === null) {
      if (data?.data.length) {
        handleSelect(data.data[0]);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data?.data, merchant]);

  const handleSelect = async (merch: MerchantListedData) => {
    const check = await getMerchant({ merchant_id: merch.merchant_id })
      .unwrap();
    if (check.data.status !== "Verified" && isJustLoggedIn && !shouldNotify) {
      dispatch(setNotification({ shouldNotify: true, isJustLoggedIn: false }));
    }
    dispatch(setSelectedMerchant({ merchant: merch }));
  };

  return (
    <Menu isLazy>
      {() => (
        <>
          <MenuButton display={["none", "flex"]}>
            <HStack
              display={["none", "flex"]}
              justifyContent="space-between"
              className="w-[226px] h-[55px] p-[9px] rounded-[4px] border border-brand-900"
              py="4"
              divider={
                <Divider orientation="vertical" borderColor="gray.400" />
              }
            >
              {merchant && (
                <HStack>
                  <Box width="16px" height="16px" rounded="2px"></Box>
                  <Text color="#4F5D75" fontSize="sm">
                    {merchant.name}
                  </Text>
                </HStack>
              )}
              <ChevronDownIcon width="20px" height="20px" />
            </HStack>
          </MenuButton>
          <MenuList display={["none", "flex"]}>
            <Box className="border-b mx-[12px] mb-1">
              <Text className="text-gray-400 mb-3 text-sm">
                <FormattedMessage id="select_active_account" />
              </Text>
            </Box>
            {data?.data.map((merchant) => (
              <MenuItem
                key={merchant.merchant_id}
                onClick={() => handleSelect(merchant)}
              >
                <HStack
                  justifyContent="space-between"
                  className="w-[226px] h-[25px] p-[9px]"
                  py="4"
                >
                  <HStack>
                    <Box width="16px" height="16px" rounded="2px"></Box>
                    <Text isTruncated>{merchant.name}</Text>
                  </HStack>
                  <CheckIcon
                    className="text-green-600"
                    width="20px"
                    height="20px"
                  />
                </HStack>
              </MenuItem>
            ))}
          </MenuList>
        </>
      )}
    </Menu>
  );
};

export default OrgsList;
