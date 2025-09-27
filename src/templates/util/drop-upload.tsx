// IDUpload.tsx
import React, { memo, useRef, useState } from "react";

import {
  Box,
  FormControl,
  FormLabel,
  Link,
  Progress,
  Text,
  useColorModeValue,
  useToast,
} from "@chakra-ui/react";

import { getSessionToken } from "@utils/session-manager";

// import { useUploadDocMutation } from "@services/endpoints";

interface Props {
  label: string;
  name: keyof FormFieldUpload;
  category?: string;
  folder?: string;
  url: string;
  onChange: (file: File | null) => void;
  setUploaded: React.Dispatch<React.SetStateAction<Partial<FormFieldUpload>>>;
}

const DropUpload: React.FC<Props> = (
  { label, name, onChange, setUploaded, category, folder, url },
) => {
  const [file, setFile] = useState<File | null>(null);

  const [progress, setProgress] = useState<number>(0);
  const [uploading, setUploading] = useState<boolean>(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const bg = useColorModeValue("blue.50", "blue.900");
  const toast = useToast();
  // const [uploadDoc, {isLoading, }] = useUploadDocMutation();

  const handleUpload = async (file: File) => {
    if (!file) return;
    const bodyFormData = new FormData();

    bodyFormData.append("file", file);
    bodyFormData.append("category", category ?? "");
    bodyFormData.append("folder", folder ?? "");
    try {
      setUploading(true);
      setProgress(0);

      const xhr = new XMLHttpRequest();
      xhr.open("POST", `${url}`);
      xhr.setRequestHeader("Authorization", `Bearer ${getSessionToken()}`);

      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable) {
          const percent = Math.round((event.loaded / event.total) * 100);
          setProgress(percent);
        }
      };

      xhr.onload = () => {
        setUploading(false);
        if (xhr.status === 200) {
          const response = JSON.parse(xhr.responseText);
          console.log("response", response);
          setUploaded((vals) => ({ ...vals, [name]: response.data.file_url }));

          toast({
            status: "success",
            position: "top-right",
            description: "Document uploaded successfully",
            variant: "subtle",
          });
        } else {
          toast({
            status: "error",
            position: "top-right",
            description: "Upload failed",
            variant: "subtle",
          });
        }
      };
      xhr.onerror = () => {
        setUploading(false);
        toast({
          status: "error",
          position: "top-right",
          description: "Upload error",
          variant: "subtle",
        });
      };
      xhr.send(bodyFormData);
      // const result = await uploadDoc(bodyFormData).unwrap();
      // setUploaded((vals) => ({ ...vals, [name]: result.file_url }));
    } catch (error) {
      console.error(error);
      setUploading(false);
      toast({
        status: "error",
        position: "top-right",
        description: `Error uploading ${file.type}`,
        variant: "subtle",
      });
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0] || null;
    onChange(file);
    handleUpload(file);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    onChange(file);
    handleUpload(file!);
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  return (
    <FormControl>
      <FormLabel>{label}</FormLabel>
      <Box
        bg={bg}
        border="2px dashed"
        borderColor="blue.200"
        borderRadius="md"
        px={6}
        py={3}
        textAlign="center"
        cursor="pointer"
        onClick={(e) => {
          e.stopPropagation();
          inputRef.current?.click();
        }}
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
      >
        <Text color="gray.500">
          {file ? file.name : "Drop files or "}
          {!file && (
            <Link
              color="blue.500"
              onClick={(e) => {
                e.stopPropagation();
                inputRef.current?.click();
              }}
            >
              browse from computer
            </Link>
          )}
        </Text>
        {uploading && (
          <>
            <Progress value={progress} w="100%" borderRadius="md" />
            <Text fontSize="sm" color="gray.600">
              {progress}%
            </Text>
          </>
        )}
        <input
          type="file"
          accept="application/pdf"
          ref={inputRef}
          hidden
          onChange={handleFileChange}
        />
      </Box>
    </FormControl>
  );
};

export default memo(DropUpload);
