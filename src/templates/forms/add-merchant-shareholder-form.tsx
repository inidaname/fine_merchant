/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import React, { useEffect, useState } from 'react';

import { FormProvider, SubmitHandler, useForm } from 'react-hook-form';

import { Grid } from '@components';
import { useRouter, useStepNavigation } from '@hooks';
import {
  useAddMarchantShareholderMutation,
  useLazyGetMarchantShareholderQuery,
} from '@services/endpoints';
import { setDetails } from '@store/reducers/business-detail';
import { clearStep } from '@store/reducers/business-steps-slice';
import { clearFilledSteps, setFilledStates } from '@store/reducers/form-filled-steps';
import { clearLoading, setIsLoading } from '@store/reducers/form-loading-slice';
import { setValidation } from '@store/reducers/form-validation-slice';
import { setFormData } from '@store/reducers/formdata-slice';
import { useAppDispatch, useAppSelector } from '@store/store';
import DataDetails from '@templates/business/data-details';

const AddMerchantShareholderForm: React.FC = () => {
  const route = useRouter();
  const dispatch = useAppDispatch();
  const { shareholderDetail } = useAppSelector((state) => state.busenssDetial);
  const { filledSteps } = useAppSelector((state) => state.filledSteps);
  const { merchant } = useAppSelector((state) => state.selectedMerchant);
  const { step } = useAppSelector((state) => state.businessStep);
  const { nextStep } = useStepNavigation(step!);
  const [getShareholder, { data: shareholderData }] = useLazyGetMarchantShareholderQuery();
  const [addMarchantShareholder] = useAddMarchantShareholderMutation();
  const [formDetails, setFormDetails] = useState<typeof shareholderDetail | null>(null);

  const methods = useForm<ShareholderInput>();

  useEffect(() => {
    const fetchShareholder = async () => {
      if (!merchant) return;
      await getShareholder({ merchantId: merchant.merchant_id });

      try {
        if (shareholderData?.data && shareholderData.data.length > 0) {
          const { merchant_id, id, created_at, updated_at, file_url_string, id_type, ...rest } =
            shareholderData.data[0];

          const updatedFormDetails = Object.keys(rest).reduce(
            (acc: any, key) => {
              acc[key] = {
                ...(shareholderDetail![key as keyof typeof shareholderDetail] as any),
                value:
                  rest[
                    key as keyof Omit<ShareholderInput, 'merchantId' | 'id' | 'id_file' | 'id_type'>
                  ],
              };
              return acc;
            },
            { ...shareholderDetail }
          );

          setFormDetails(updatedFormDetails);
          dispatch(
            setDetails({
              shareholderDetail: updatedFormDetails as any,
            })
          );
        } else {
          setFormDetails(shareholderDetail);
        }
      } catch (error) {
        setFormDetails(shareholderDetail);
      }
    };

    fetchShareholder();
  }, [merchant, shareholderData?.data]);

  const onSubmit: SubmitHandler<ShareholderInput> = async (values) => {
    dispatch(setIsLoading({ isLoading: true }));

    // Add any transformations required for the submitted data
    const transformedValues = {
      ...values,
      shares_owned: +values.shares_owned,
      id_type: 2,
    };

    // Dispatch transformed form data
    dispatch(setFormData({ shareholder: transformedValues }));

    // Create updated shareholder details
    const updatedDetails = shareholderDetail
      ? Object.keys(transformedValues).reduce(
          (acc: any, key) => {
            acc[key] = {
              ...shareholderDetail[key as keyof typeof shareholderDetail],
              value: transformedValues[key as keyof ShareholderInput],
            };
            return acc;
          },
          { ...shareholderDetail } as typeof shareholderDetail
        )
      : {};

    // Dispatch updated details
    dispatch(
      setDetails({
        shareholderDetail: updatedDetails,
      })
    );

    // Update filled steps if necessary
    if (step && !filledSteps.includes(step)) {
      dispatch(setFilledStates({ filledSteps: [...filledSteps, step] }));
    }

    let id;
    if (shareholderData?.data && shareholderData.data.length > 0) {
      id = shareholderData.data[0].id;
    }

    try {
      if (merchant) {
        await addMarchantShareholder({
          ...transformedValues,
          id,
          merchantId: merchant?.merchant_id,
        }).unwrap();
      }
      dispatch(clearLoading());
      nextStep();
    } catch (error) {
      dispatch(clearLoading());
    }
  };

  useEffect(() => {
    dispatch(setValidation({ isValid: methods.formState.isValid }));
  }, [methods.formState.isValid]);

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
          {formDetails && <DataDetails control={methods.control} editable data={formDetails} />}
        </Grid>
      )}
    </FormProvider>
  );
};

export default AddMerchantShareholderForm;
