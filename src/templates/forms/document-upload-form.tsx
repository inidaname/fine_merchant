'use client';

import React from 'react';

import { Box } from '@components';
import DynamicUpload from '@templates/business/dynamic-upload';

const DocumentUploadForm: React.FC = ({}) => {
  return (
    <Box className="w-full py-2">
      <DynamicUpload />
    </Box>
  );
};

export default DocumentUploadForm;
