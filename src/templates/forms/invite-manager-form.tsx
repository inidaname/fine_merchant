'use client';

import React, { memo } from 'react';

import { FormProvider, SubmitHandler, useForm } from 'react-hook-form';

import { Box, Input, Select } from '@components';
import { useGetAllRolesQuery } from '@services/endpoints';

interface Props {
  onSubmit: SubmitHandler<{ email: string; role_id: string }>;
}

const InviteManagerForm: React.FC<Props> = ({ onSubmit }) => {
  const methods = useForm<{ email: string; role_id: string }>();
  const { data } = useGetAllRolesQuery();

  return (
    <FormProvider {...methods}>
      <Box
        className="w-full space-y-6"
        as="form"
        id="invite-new-manager-form"
        onSubmit={methods.handleSubmit(onSubmit)}
      >
        <Input
          name="email"
          type="email"
          control={methods.control}
          placeholder="Enter email to invite"
          label="email_address"
        />
        <Select
          control={methods.control}
          placeholder="Select a Role"
          name="role_id"
          label="user_role"
        >
          {data?.data.map((role) => (
            <option key={role.id} value={role.id}>
              {role.role_name}
            </option>
          ))}
        </Select>
      </Box>
    </FormProvider>
  );
};

export default memo(InviteManagerForm);
