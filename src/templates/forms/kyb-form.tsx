"use client";
import React, { useState } from "react";

import {
  FormControl,
  FormErrorMessage,
  FormLabel,
  Input,
  Select,
  Textarea,
  useToast,
} from "@chakra-ui/react";
import {
  Controller,
  FormProvider,
  SubmitHandler,
  useForm,
  useFormContext,
} from "react-hook-form";

import { Box } from "@components";
import { useAppSelector } from "@store/store";
import NigeriaPhoneInput from "@templates/forms/phone-input";
import DropUpload from "@templates/util/drop-upload";

interface Props {
  steps: "shareholder" | "business";
  onClose: (kyb: KYBFormField) => void;
}

interface FormListProps {
  setUploaded: React.Dispatch<React.SetStateAction<Partial<FormFieldUpload>>>;
  merchant_id: string;
}

const ShareholderInfo: React.FC<FormListProps> = (
  { setUploaded, merchant_id },
) => {
  const form = useFormContext<KYBFormField>();
  return (
    <>
      <FormControl isInvalid={!!form.formState.errors?.shareholder?.first_name}>
        <FormLabel fontWeight="light" fontSize="sm">
          First Name
        </FormLabel>
        <Input
          placeholder="Enter First Name"
          {...form.register("shareholder.first_name", {
            required: "First Name cannot be empty",
          })}
        />
        {form.formState.errors?.shareholder?.first_name && (
          <FormErrorMessage>
            {form.formState.errors.shareholder.first_name.message}
          </FormErrorMessage>
        )}
      </FormControl>
      <FormControl isInvalid={!!form.formState.errors?.shareholder?.last_name}>
        <FormLabel fontWeight="light" fontSize="sm">
          Last Name
        </FormLabel>
        <Input
          placeholder="Enter Last Name"
          {...form.register("shareholder.last_name", {
            required: "Last Name cannot be empty",
          })}
        />
        {form.formState.errors?.shareholder?.last_name && (
          <FormErrorMessage>
            {form.formState.errors.shareholder.last_name.message}
          </FormErrorMessage>
        )}
      </FormControl>
      <FormControl isInvalid={!!form.formState.errors?.shareholder?.dob}>
        <FormLabel fontWeight="light" fontSize="sm">
          Date of Birth
        </FormLabel>
        <Input
          type="date"
          placeholder="Date of Birth"
          {...form.register("shareholder.dob", {
            required: "Date of Birth cannot be empty",
          })}
        />
        {form.formState.errors?.shareholder?.dob && (
          <FormErrorMessage>
            {form.formState.errors.shareholder.dob.message}
          </FormErrorMessage>
        )}
      </FormControl>
      <NigeriaPhoneInput
        control={form.control}
        name="shareholder.phone_number"
        label="phone_number"
      />
      <FormControl isInvalid={!!form.formState.errors?.shareholder?.bvn}>
        <FormLabel fontWeight="light" fontSize="sm">
          BVN
        </FormLabel>
        <Input
          type="text"
          placeholder="Enter Bank Verification Number"
          {...form.register("shareholder.bvn", {
            required: "BVN cannot be empty",
            minLength: {
              value: 11,
              message: "BVN must be 11 characters",
            },
            maxLength: {
              value: 11,
              message: "BVN cannot exceed 11 characters",
            },
          })}
        />
        {form.formState.errors?.shareholder?.bvn && (
          <FormErrorMessage>
            {form.formState.errors.shareholder.bvn.message}
          </FormErrorMessage>
        )}
      </FormControl>
      <FormControl isInvalid={!!form.formState.errors?.shareholder?.nin}>
        <FormLabel fontWeight="light" fontSize="sm">
          NIN
        </FormLabel>
        <Input
          type="text"
          placeholder="Enter Bank Verification Number"
          {...form.register("shareholder.nin", {
            required: "NIN cannot be empty",
            minLength: {
              value: 11,
              message: "NIN must be 11 characters",
            },
            maxLength: {
              value: 11,
              message: "NN cannot exceed 11 characters",
            },
          })}
        />
        {form.formState.errors?.shareholder?.nin && (
          <FormErrorMessage>
            {form.formState.errors.shareholder.nin.message}
          </FormErrorMessage>
        )}
      </FormControl>
      <Controller
        name="shareholder.id_file"
        control={form.control}
        render={({ field }) => (
          <DropUpload
            url={`${process.env.API_URL}merchants/${merchant_id}/upload`}
            category="kyc"
            folder="compliance"
            setUploaded={setUploaded}
            name="id_file"
            label="ID Card ( Passport, NIN e.t.c )"
            onChange={field.onChange}
          />
        )}
      />
    </>
  );
};

const BusinessInfo: React.FC<FormListProps> = (
  { setUploaded, merchant_id },
) => {
  const form = useFormContext<KYBFormField>();
  const [memartRequired, setMemartRequired] = useState<boolean>(false);
  return (
    <>
      <FormControl
        isInvalid={!!form.formState.errors?.business_info?.business_name}
      >
        <FormLabel fontWeight="light" fontSize="sm">
          Registered Name
        </FormLabel>
        <Input
          placeholder="Enter Registered Name"
          {...form.register("business_info.business_name", {
            required: "Registered Name cannot be empty",
          })}
        />
        {form.formState.errors?.business_info?.business_name && (
          <FormErrorMessage>
            {form.formState.errors.business_info.business_name.message}
          </FormErrorMessage>
        )}
      </FormControl>
      <FormControl
        isInvalid={!!form.formState.errors?.business_info?.cac_number}
      >
        <FormLabel fontWeight="light" fontSize="sm">
          Cooperate Affiars Commission (CAC) Number
        </FormLabel>
        <Input
          placeholder="Enter Registered Name"
          {...form.register("business_info.cac_number", {
            required: "CAC Number cannot be empty",
            setValueAs: (value) => value.toUpperCase(),
          })}
        />
        {form.formState.errors?.business_info?.cac_number && (
          <FormErrorMessage>
            {form.formState.errors.business_info.cac_number.message}
          </FormErrorMessage>
        )}
      </FormControl>
      <FormControl
        isInvalid={!!form.formState.errors?.business_info?.business_type}
      >
        <FormLabel fontWeight="light" fontSize="sm">
          Business type
        </FormLabel>
        <Select
          placeholder="Select Business Type"
          {...form.register("business_info.business_type", {
            required: "Registered Name cannot be empty",
            onChange: (val) => {
              if (val.target.value === "RC") {
                setMemartRequired(true);
              } else {
                setMemartRequired(false);
              }
            },
          })}
        >
          <option value="BN">BN</option>
          <option value="RC">RC</option>
          <option value="IT">IT</option>
        </Select>
        {form.formState.errors?.business_info?.business_type && (
          <FormErrorMessage>
            {form.formState.errors.business_info.business_type.message}
          </FormErrorMessage>
        )}
      </FormControl>
      <FormControl
        isInvalid={!!form.formState.errors?.business_info?.registration_date}
      >
        <FormLabel fontWeight="light" fontSize="sm">
          Registration Date
        </FormLabel>
        <Input
          type="date"
          placeholder="Registration Date"
          {...form.register("business_info.registration_date", {
            required: "Registeration date cannot be empty",
          })}
        />
        {form.formState.errors?.business_info?.registration_date && (
          <FormErrorMessage>
            {form.formState.errors.business_info.registration_date.message}
          </FormErrorMessage>
        )}
      </FormControl>
      <FormControl
        isInvalid={!!form.formState.errors?.business_info?.registered_address}
      >
        <FormLabel fontWeight="light" fontSize="sm">
          Registered Address
        </FormLabel>
        <Textarea
          placeholder="Enter Registered Address"
          {...form.register("business_info.registered_address", {
            required: "Registered Address cannot be empty",
          })}
        />
        {form.formState.errors?.business_info?.registered_address && (
          <FormErrorMessage>
            {form.formState.errors.business_info?.registered_address.message}
          </FormErrorMessage>
        )}
      </FormControl>
      <Controller
        name="business_info.utility_bill"
        control={form.control}
        render={({ field }) => (
          <DropUpload
            url={`${process.env.API_URL}merchants/${merchant_id}/upload`}
            category="kyc"
            folder="compliance"
            setUploaded={setUploaded}
            name="utility_bill"
            label="Utility Bill"
            onChange={field.onChange}
          />
        )}
      />

      <Controller
        name="business_info.cac_document"
        control={form.control}
        render={({ field }) => (
          <DropUpload
            url={`${process.env.API_URL}merchants/${merchant_id}/upload`}
            category="kyc"
            folder="compliance"
            setUploaded={setUploaded}
            name="cac_document"
            label="CAC certificate"
            onChange={field.onChange}
          />
        )}
      />
      {memartRequired && (
        <Controller
          name="business_info.memart"
          control={form.control}
          render={({ field }) => (
            <DropUpload
              url={`${process.env.API_URL}merchants/${merchant_id}/upload`}
              category="kyc"
              folder="compliance"
              setUploaded={setUploaded}
              name="memart"
              label="MEMART"
              onChange={field.onChange}
            />
          )}
        />
      )}
    </>
  );
};

const KYBForm: React.FC<Props> = ({ steps, onClose }) => {
  const form = useForm<KYBFormField>({ mode: "onBlur" });
  const toast = useToast();
  const [uploaded, setUploaded] = useState<Partial<FormFieldUpload>>({});
  const { merchant } = useAppSelector((state) => state.selectedMerchant);
  const onSubmitShareholder: SubmitHandler<KYBFormField> = async (value) => {
    onClose({
      shareholder: { ...value.shareholder, id_file: uploaded.id_file! },
      business_info: { ...value.business_info, ...uploaded },
    });
  };
  const onSubmitBusiness: SubmitHandler<KYBFormField> = async (value) => {
    const { getValues } = form;
    const v = getValues("business_info.business_type");
    if (v === "RC" && (!uploaded.memart || uploaded.memart === "")) {
      toast({
        status: "error",
        description: "MEMART for RC Business is required",
      });
    } else {
      onClose({
        shareholder: { ...value.shareholder, id_file: uploaded.id_file! },
        business_info: { ...value.business_info, ...uploaded },
      });
    }
  };
  return steps === "shareholder"
    ? (
      <FormProvider {...form}>
        <Box
          as="form"
          className="space-y-6 my-4"
          id="shareholder-form-prembly"
          onSubmit={form.handleSubmit(onSubmitShareholder)}
        >
          {merchant && (
            <ShareholderInfo
              setUploaded={setUploaded}
              merchant_id={merchant.merchant_id}
            />
          )}
        </Box>
      </FormProvider>
    )
    : (
      <FormProvider {...form}>
        <Box
          as="form"
          className="space-y-6 my-4"
          id="business-form-prembly"
          onSubmit={form.handleSubmit(onSubmitBusiness)}
        >
          {merchant && (
            <BusinessInfo
              setUploaded={setUploaded}
              merchant_id={merchant.merchant_id}
            />
          )}
        </Box>
      </FormProvider>
    );
};

export default KYBForm;
