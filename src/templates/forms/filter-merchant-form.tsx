import React, { memo } from 'react';

import { useFormContext } from 'react-hook-form';

import { OPTIONAL_FEILDS } from '@constant/data-type';
import { setBusinessType } from '@store/reducers/business-type-slice';
import { useAppDispatch } from '@store/store';
import DataDetails from '@templates/business/data-details';

interface Props {
  data: object;
}

const FilterMerchantForm: React.FC<Props> = ({ data }) => {
  const dispatch = useAppDispatch();
  const methods = useFormContext<MerchantInput>();
  const businessTypeValue = methods.watch('business_type');

  const filteredFormDetails =
    businessTypeValue === 'unregistered'
      ? Object.fromEntries(
          Object.entries(data || {}).filter(([key]) => !OPTIONAL_FEILDS.includes(key))
        )
      : data;

  dispatch(setBusinessType({ business_type: businessTypeValue as 'registered' | 'unregistered' }));

  return <DataDetails control={methods.control} editable data={filteredFormDetails} />;
};

export default memo(FilterMerchantForm);
