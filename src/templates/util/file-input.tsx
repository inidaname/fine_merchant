/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import React, { useState } from 'react';

import { Box, ChakraInput, Text } from '@components';

interface Props {
  handleInputChange: (index: number, value: string | File, field: keyof DocumentFIle) => void;
  index: number;
  // control: Control<FieldValues, any>;
  doc: DocumentFIle;
}

const FileInput: React.FC<Props> = ({ doc, handleInputChange, index }) => {
  const [fileName, setFileName] = useState<File>();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleInputChange(index, e.target.files ? e.target.files[0] : e.target.value, 'urlOrFile');
    const file = e.target.files?.[0];
    if (file instanceof File) {
      setFileName(file);
    }
  };
  return (
    <Box
      position="relative"
      flex={1}
      h="48px"
      bg="gray.100"
      borderRadius="md"
      display="flex"
      // alignItems="center"
      justifyContent="center"
      // cursor="pointer"
    >
      <Text
        position="absolute"
        top="auto"
        left="auto"
        alignSelf="center"
        color="gray.500"
        fontSize="sm"
      >
        {fileName?.name || 'Upload'}
      </Text>
      <ChakraInput
        placeholder="URL or upload?"
        type="file"
        name={doc.type}
        position="absolute"
        onChange={handleChange}
        opacity={0}
        top={0}
        left={0}
        w="full"
        h="48px"
        cursor="pointer"
      />
    </Box>
  );
};

export default FileInput;
