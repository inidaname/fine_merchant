/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-non-null-asserted-optional-chain */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */

"use client";

import React, { useEffect, useState } from "react";

import { useToast } from "@chakra-ui/react";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";

import { Center, Grid, Spinner } from "@components";
import { formatErrorMessages } from "@helper/format_errors";
import { useStepNavigation } from "@hooks";
import {
  useCreateMarchantMutation,
  useGetBankListQuery,
  useLazyGetMerchantByIdQuery,
  useVerfiyBankDetailsMutation,
} from "@services/endpoints";
import { setDetails } from "@store/reducers/business-detail";
import { setBusinessType } from "@store/reducers/business-type-slice";
import { setFilledStates } from "@store/reducers/form-filled-steps";
import { clearLoading, setIsLoading } from "@store/reducers/form-loading-slice";
import { setFormData } from "@store/reducers/formdata-slice";
import { useAppDispatch, useAppSelector } from "@store/store";
// import DataDetails from '@templates/business/data-details';

import FilterMerchantForm from "./filter-merchant-form";

type Props = Record<string, never>;

type MerchantInputExtended = MerchantInput & { account_name: string };

const CreateMerchantForm: React.FC<Props> = () => {
  const [createMerchant] = useCreateMarchantMutation();
  const { step } = useAppSelector((state) => state.businessStep);
  const { businessDetail } = useAppSelector((state) => state.busenssDetial);
  const { filledSteps } = useAppSelector((state) => state.filledSteps);
  const { merchant } = useAppSelector((state) => state.selectedMerchant);
  const { nextStep } = useStepNavigation(step!);
  const dispatch = useAppDispatch();

  const methods = useForm<MerchantInputExtended>();
  const [formDetails, setFormDetails] = useState<typeof businessDetail | null>(
    null,
  );

  const [getMerchant, { isLoading: isMerchantLoading, data: merchanData }] =
    useLazyGetMerchantByIdQuery();
  const [verifyAccount, { data: bankDetails }] = useVerfiyBankDetailsMutation();
  const { data: bankList } = useGetBankListQuery();
  const bankAcct = methods.watch("bank_account_number");
  const bankCode = methods.watch("bank_code");
  const toast = useToast();

  useEffect(() => {
    const fetchBankDetail = async () => {
      if (bankAcct && bankAcct.length === 10 && bankCode) {
        await verifyAccount({
          account_number: bankAcct,
          sort_code: bankCode,
          merchant_id: "",
        })
          .unwrap()
          .then((result) => {
            methods.setValue("account_name", result.data.accountName);
          })
          .catch((er) => {
            methods.setValue("account_name", "");
            const formatted = formatErrorMessages((er as any).data.message);
            toast({
              status: "error",
              description: formatted[0],
              position: "top-right",
              variant: "subtle",
            });
          });
      }
    };

    fetchBankDetail();
  }, [bankAcct, bankCode]);

  useEffect(() => {
    const fetchMerchantData = async () => {
      if (!merchant) return;

      await getMerchant({ merchant_id: merchant?.merchant_id }).unwrap();

      try {
        if (merchanData?.data) {
          const {
            created_at,
            updated_at,
            wallet_type,
            status,
            environment,
            currency,
            business_id,
            ...rest
          } = merchanData.data;

          dispatch(
            setBusinessType({
              business_type: rest.business_type as
                | "registered"
                | "unregistered",
            }),
          );

          if (rest.bank_account_number && rest.bank_code) {
            await verifyAccount({
              account_number: rest.bank_account_number,
              sort_code: rest.bank_code,
              merchant_id: "",
            }).unwrap();
          }

          const updatedFormDetails = Object.keys(businessDetail as object)
            .reduce(
              (acc: any, key) => {
                acc[key] = {
                  ...(businessDetail![
                    key as keyof typeof businessDetail
                  ] as any),
                  value: rest[key as keyof MerchantInput],
                };
                return acc;
              },
              { ...businessDetail },
            );

          if (bankDetails?.data.accountName) {
            updatedFormDetails.account_name = {
              ...businessDetail?.account_name,
              value: bankDetails.data.accountName as string,
            };
          }

          setFormDetails(updatedFormDetails as any);

          dispatch(setFormData({ business_details: rest }));
          dispatch(setDetails({ businessDetail: updatedFormDetails }));
        }
      } catch (error) {
        console.error("Error fetching merchant data:", error);
      }
    };

    fetchMerchantData();

    return () => {
      if (merchant) {
        getMerchant({ merchant_id: merchant?.merchant_id }).unsubscribe();
      }
    };
  }, [merchanData?.data, merchant]);

  const onSubmit: SubmitHandler<MerchantInputExtended> = async (formValues) => {
    const { account_name, ...values } = formValues;
    dispatch(setIsLoading({ isLoading: true }));
    if (!merchant) return;

    try {
      // Update bank details
      const selectedBank = bankList?.data.find((bank) =>
        bank.code === values.bank_code
      );
      if (selectedBank) {
        values.bank_name = selectedBank.name;
      }

      values.business_projection_value = Number(
        values.business_projection_value,
      );

      const updatedFormData = Object.keys(values).reduce(
        (acc: any, key) => {
          acc[key] = {
            ...(businessDetail![key as keyof typeof businessDetail] as any),
            value: values[key as keyof MerchantInput],
          };
          return acc;
        },
        { ...businessDetail } as typeof businessDetail,
      );

      dispatch(
        setFormData({
          business_details: {
            ...values,
            logo: businessDetail?.logo?.value || "not provided",
          },
        }),
      );

      dispatch(setDetails({ businessDetail: updatedFormData }));

      if (step && !filledSteps.includes(step)) {
        dispatch(setFilledStates({ filledSteps: [...filledSteps, step] }));
      }
      await createMerchant({ ...values, merchant_id: merchant.merchant_id })
        .unwrap();
      dispatch(clearLoading());
      nextStep();
    } catch (error) {
      console.error("Error submitting form:", error);
      const formatted = formatErrorMessages((error as any).data.message);

      toast({
        description: formatted[0],
        position: "top-right",
        status: "error",
      });
    } finally {
      dispatch(clearLoading());
    }
  };

  return (
    <FormProvider {...methods}>
      {step && (
        <Grid
          as="form"
          templateColumns={["repeat(1, 1fr)", "repeat(2, 1fr)"]}
          columnGap="4"
          rowGap="3"
          id={step}
          className="w-full py-2"
          onSubmit={methods.handleSubmit(onSubmit)}
        >
          {formDetails
            ? <FilterMerchantForm data={formDetails} />
            : (
              <Center width="full" height="full">
                <Spinner width="md" height="md" />
              </Center>
            )}
        </Grid>
      )}
    </FormProvider>
  );
};

export default CreateMerchantForm;
