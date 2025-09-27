/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState } from "react";

import { useToast } from "@chakra-ui/react";
import { FormattedMessage } from "react-intl";

import { Button, HStack, Text, VStack } from "@components";
import { RiUpload2Line } from "@constant/other-icons";
import { useRouter } from "@hooks";
import {
  useAddMerchantDocumentsMutation,
  useUploadDocMutation,
} from "@services/endpoints";
import { clearStep } from "@store/reducers/business-steps-slice";
import { clearFilledSteps } from "@store/reducers/form-filled-steps";
import { clearLoading, setIsLoading } from "@store/reducers/form-loading-slice";
import { useAppDispatch, useAppSelector } from "@store/store";
import FileInput from "@templates/util/file-input";

const documentTypes = [
  { value: "company_registration", label: "Company Registration" },
  { value: "tax_certificate", label: "Tax Certificate" },
  { value: "bank_statement", label: "Bank Statement" },
];

interface ButtonProps {
  documentUpload: DocumentFIle[];
  setDocuments: React.Dispatch<React.SetStateAction<DocumentFIle[]>>;
  isDisable?: boolean;
  category?: string;
  folder?: string;
}

const UploadButton: React.FC<ButtonProps> = (
  { documentUpload, setDocuments, isDisable, category, folder },
) => {
  const [uploadDoc, { isLoading }] = useUploadDocMutation();
  const toast = useToast();

  const handleUpload = async () => {
    const bodyFormData = new FormData();
    if (documentUpload) {
      for (const doc of documentUpload) {
        bodyFormData.append("file", doc.urlOrFile);
        bodyFormData.append("category", category ?? "");
        bodyFormData.append("folder", folder ?? "");
        try {
          const result = await uploadDoc({
            formData: bodyFormData,
            merchant_id: "",
          }).unwrap();
          updateDocuments(doc.type, result.file_url);
        } catch (error) {
          console.error("Error uploading file:", error);
          toast({
            status: "error",
            position: "top-right",
            description: `Error uploading ${doc.type}`,
            variant: "subtle",
          });
          return;
        }
      }
      toast({
        status: "success",
        position: "top-right",
        description: "All documents uploaded successfully",
        variant: "subtle",
      });
    }
  };

  const updateDocuments = (type: string, fileUrl: string) => {
    setDocuments((docs) =>
      docs.map((doc) => {
        if (doc.type === type) {
          doc.urlOrFile = fileUrl;
        }
        return doc;
      })
    );
  };

  return (
    <Button
      aria-label="upload document"
      onClick={() => handleUpload()}
      isLoading={isLoading}
      isDisabled={isDisable}
      rightIcon={<RiUpload2Line />}
    >
      Upload
    </Button>
  );
};

const DynamicUpload = () => {
  const [documents, setDocuments] = useState<DocumentFIle[]>(
    documentTypes.map((doc) => ({ type: doc.label, urlOrFile: "" })),
  );
  const { step } = useAppSelector((state) => state.businessStep);
  const { merchant } = useAppSelector((state) => state.selectedMerchant);
  const route = useRouter();
  const dispatch = useAppDispatch();
  const [addDocs] = useAddMerchantDocumentsMutation();
  const toast = useToast();

  // const handleAddDocument = () => {
  //   if (documents.length < documentTypes.length) {
  //     setDocuments([...documents, { type: '', urlOrFile: '' }]);
  //   }
  // };

  // const handleRemoveDocument = (index: number) => {
  //   const updatedDocuments = [...documents];
  //   updatedDocuments.splice(index, 1);
  //   setDocuments(updatedDocuments);
  // };

  const handleInputChange = (
    index: number,
    value: string | File,
    field: keyof DocumentFIle,
  ) => {
    const updatedDocuments = [...documents];
    if (field === "urlOrFile") {
      if (typeof value === "string" || value instanceof File) {
        updatedDocuments[index][field] = value;
      }
    } else if (field === "type" && typeof value === "string") {
      updatedDocuments[index][field] = value;
    }
    setDocuments(updatedDocuments);
  };

  // Get available options for the dropdown
  // const getAvailableOptions = (currentIndex: number) => {
  //   const selectedTypes = documents
  //     .filter((_, index) => index !== currentIndex) // Exclude current index
  //     .map((doc) => doc.type);
  //   return documentTypes.filter(
  //     (option) => !selectedTypes.includes(option.value) // Exclude already selected types
  //   );
  // };

  const onSubmit: React.FormEventHandler<HTMLDivElement> = async (e) => {
    e.preventDefault();
    dispatch(setIsLoading({ isLoading: true }));
    if (documents.length === 0) {
      dispatch(clearLoading());
      return;
    }
    if (
      documents.some((doc) =>
        typeof doc.urlOrFile !== "string" || doc.urlOrFile === ""
      )
    ) {
      dispatch(clearLoading());
      toast({
        status: "error",
        position: "top-right",
        description: "All Documents must be uploaded before submitting",
        variant: "subtle",
      });
      return;
    }

    const prepareDoc: Omit<MerchantDocsInput, "id">[] = documents.map((
      doc,
    ) => ({
      document_type: doc.type,
      document_url: doc.urlOrFile as string,
    }));

    try {
      if (merchant) {
        await addDocs({
          merchant_id: merchant.merchant_id,
          body: prepareDoc,
        }).unwrap();

        dispatch(clearLoading());
        dispatch(clearFilledSteps());
        dispatch(clearStep());
        route.push("/business");
      }
    } catch (error) {
      // TODO: fix 500 error
      dispatch(clearLoading());
      dispatch(clearFilledSteps());
      dispatch(clearStep());
      route.push("/business");
    }
  };

  return (
    <VStack spacing={4} as="form" id={step!} onSubmit={onSubmit}>
      {documents.map((doc, index) => (
        <HStack
          key={index}
          spacing={4}
          w="full"
          className="border p-2 rounded-md"
          alignItems="center"
        >
          {
            /* <Select
            placeholder="Select Document to upload"
            onChange={(e) => handleInputChange(index, e.target.value, 'type')}
          >
            {getAvailableOptions(index).map((option) => (
              <option key={option.value} value={option.value}>
                <FormattedMessage id={option.value} />
              </option>
            ))}
          </Select> */
          }
          <Text flex="1">
            <FormattedMessage id={doc.type} />
          </Text>

          <FileInput
            // control={control}
            doc={doc}
            handleInputChange={handleInputChange}
            index={index}
          />

          {
            /* {documents.length > 1 && (
            <IconButton
              icon={<RiDeleteBin2Line />}
              onClick={() => handleRemoveDocument(index)}
              aria-label="Remove document"
            />
          )} */
          }
          {
            /* {documents[index].urlOrFile && documents[index].type && (
            <UploadButton documentUpload={documents[index]} setDocuments={setDocuments} />
          )} */
          }
        </HStack>
      ))}

      <UploadButton
        documentUpload={documents}
        setDocuments={setDocuments}
        isDisable={documents.some((doc) => typeof doc.urlOrFile === "string")}
      />

      {
        /* <Button
        onClick={handleAddDocument}
        variant="ghost"
        backgroundColor="transparent"
        leftIcon={<RiAddLine />}
        isDisabled={documents.length >= documentTypes.length}
      >
        Add new document
      </Button> */
      }
    </VStack>
  );
};

export default DynamicUpload;
