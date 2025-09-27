/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import React, { useEffect } from "react";

import { SubmitHandler, useForm } from "react-hook-form";

import { Box, HStack, Input, Select, Textarea } from "@components";
import CurrencyInput from "@components/currency-input";
import StaticInput from "@components/custom-static-input";
import {
  useGetBankListQuery,
  useSendMoneyMutation,
  useVerfiyBankDetailsMutation,
} from "@services/endpoints/utils-endpoints";
import { setSendStatus } from "@store/reducers/sendmoney-slice";
import { useAppDispatch, useAppSelector } from "@store/store";

const SendMoneyForm: React.FC = () => {
  const methods = useForm<SendMoneyInput>();
  const { merchant } = useAppSelector((state) => state.selectedMerchant);

  // Use the hook to fetch the bank list
  const { data, error, isLoading } = useGetBankListQuery();
  const dispatch = useAppDispatch();
  const [verifyAccount, { data: bankDetail, isLoading: loading }] =
    useVerfiyBankDetailsMutation();
  const [sendMoney, sendDetails] = useSendMoneyMutation();
  const bank_code = methods.watch("sortCode");
  const account_number = methods.watch("accountNumber");

  useEffect(
    function getUserAccounEffect() {
      async function getDetails() {
        if (bank_code && account_number && account_number.length === 10) {
          await verifyAccount({
            account_number,
            sort_code: bank_code,
            merchant_id: merchant?.merchant_id ?? "",
          }).unwrap();
        }
      }

      getDetails();
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [account_number, bank_code],
  );

  useEffect(
    function sendMoneyEffect() {
      if (sendDetails.isLoading) {
        dispatch(setSendStatus({ status: "loading" }));
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [sendDetails.isLoading],
  );

  const onSumbit: SubmitHandler<SendMoneyInput> = async (values) => {
    try {
      await sendMoney(values).unwrap();
      dispatch(setSendStatus({ status: "success" }));
    } catch (error) {
      dispatch(setSendStatus({ status: "error" }));
    }
  };

  return (
    <Box
      as="form"
      id="send-money-form"
      width="full"
      className="space-y-3"
      onSubmit={methods.handleSubmit(onSumbit)}
    >
      <HStack className="w-full">
        <Input
          type="text"
          control={methods.control}
          name="accountNumber"
          label="account_number"
          maxLength={10}
        />
        {/* Dropdown Menu */}
        <Select control={methods.control} name="sortCode" label="bank_name">
          {isLoading
            ? <option>Loading...</option>
            : error
            ? <option>Error loading banks</option>
            : (
              data?.data.map((bank) => (
                <option key={bank.code} value={bank.code}>
                  {bank.name}
                </option>
              ))
              //filteredBanks.map((bank) => (
              //  <option key={bank.code} value={bank.name}>
              //    {bank.name}
              //  </option>
              //))
            )}
        </Select>
      </HStack>
      <StaticInput
        isDisabled
        control={methods.control}
        value={loading ? "...Getting Detail" : bankDetail?.data.accountName}
        name="accountName"
        label="account_name"
      />
      <Textarea control={methods.control} label="description" name="naration" />
      <div className="flex items-center">
        <CurrencyInput label="Amount" name="amount" control={methods.control} />
      </div>
    </Box>
  );
};

export default SendMoneyForm;
