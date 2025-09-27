/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
'use client';

import React, { useEffect, useState } from 'react';

import { FormProvider, SubmitHandler, useForm } from 'react-hook-form';

import { Center, Grid, Spinner } from '@components';
// import { AddressFormInput } from "@constant/data-type";
import { useFormatErrorMessages, useStepNavigation } from '@hooks';
import { useAddMarchantAddressMutation, useLazyGetMerchantAddressQuery } from '@services/endpoints';
import { setDetails } from '@store/reducers/business-detail';
import { setFilledStates } from '@store/reducers/form-filled-steps';
import { clearLoading, setIsLoading } from '@store/reducers/form-loading-slice';
import { setFormData } from '@store/reducers/formdata-slice';
import { useAppDispatch, useAppSelector } from '@store/store';
import DataDetails from '@templates/business/data-details';

const AddMerchantAddressForm: React.FC = () => {
  const dispatch = useAppDispatch();
  const { showErrorMessages } = useFormatErrorMessages();
  const { addressDetail } = useAppSelector((state) => state.busenssDetial);
  const { merchant } = useAppSelector((state) => state.selectedMerchant);
  const { filledSteps } = useAppSelector((state) => state.filledSteps);
  const { step } = useAppSelector((state) => state.businessStep);
  const [getAddress, { data: merchantAddress }] = useLazyGetMerchantAddressQuery();
  const [addAddress] = useAddMarchantAddressMutation();
  const [formDetails, setFormDetails] = useState<typeof addressDetail | null>(null);

  const { nextStep } = useStepNavigation(step!);

  const methods = useForm<AddressInput>();

  useEffect(() => {
    const fetchAddress = async () => {
      if (!merchant) return;
      try {
        const getMerchantAddr = await getAddress({ merchantId: merchant?.merchant_id }).unwrap();

        if (getMerchantAddr?.data) {
          const { created_at, updated_at, merchant_id, user_id, id, ...rest } =
            getMerchantAddr?.data;

          const updatedFormDetails = Object.keys(rest).reduce(
            (acc: any, key) => {
              acc[key] = {
                ...(addressDetail![key as keyof typeof addressDetail] as any),
                value: rest[key as keyof Omit<AddressInput, 'merchantId' | 'id'>],
              };
              return acc;
            },
            { ...addressDetail }
          );

          setFormDetails(updatedFormDetails);

          dispatch(
            setDetails({
              addressDetail: updatedFormDetails as typeof addressDetail,
            })
          );
        }
      } catch (error) {
        setFormDetails(addressDetail);
        dispatch(setDetails({ addressDetail }));
      }
    };

    fetchAddress();

    return () => {
      if (merchant) {
        getAddress({ merchantId: merchant.merchant_id }).unsubscribe();
      }
    };
  }, [merchant]);

  const onSubmit: SubmitHandler<AddressInput> = async (values) => {
    dispatch(setIsLoading({ isLoading: true }));
    values.house_number = +values.house_number;
    dispatch(setFormData({ address: values }));
    try {
      let mutFormData = {};
      if (addressDetail) {
        Object.keys(values).forEach((key) => {
          mutFormData = {
            ...mutFormData,
            [key]: {
              ...addressDetail[key as keyof typeof addressDetail],
              value: values[key as keyof AddressInput],
            },
          };
        });
      }

      dispatch(
        setDetails({
          addressDetail: mutFormData as typeof addressDetail,
        })
      );

      if (step && !filledSteps.includes(step)) {
        dispatch(setFilledStates({ filledSteps: [...filledSteps, step] }));
      }
      let id;
      if (merchantAddress?.data) {
        id = merchantAddress.data.id;
      }

      if (merchant) {
        await addAddress({ ...values, id, merchantId: merchant?.merchant_id }).unwrap();
      }
      dispatch(clearLoading());
      nextStep();
    } catch (er) {
      // nextStep();
      dispatch(clearLoading());
      showErrorMessages((er as any).data.message as string);
    }
  };

  return (
    <FormProvider {...methods}>
      {step && (
        <Grid
          as="form"
          templateColumns={['repeat(1, 1fr)', 'repeat(2, 1fr)']}
          columnGap="4"
          rowGap="3"
          id={step}
          className="w-full py-2"
          onSubmit={methods.handleSubmit(onSubmit)}
        >
          {formDetails ? (
            <DataDetails control={methods.control} editable data={formDetails} />
          ) : (
            <Center width="full" height="full">
              <Spinner width="md" height="md" />
            </Center>
          )}
        </Grid>
      )}
    </FormProvider>
  );
};

export default AddMerchantAddressForm;
