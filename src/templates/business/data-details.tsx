'use client';

import React, { useMemo } from 'react';

import { FormattedMessage } from 'react-intl';

import { GridItem, Input, Select, Text, Textarea } from '@components';
import CountrySelect from '@templates/util/country-select';

import ListBanksOptions from './list-banks-options';

interface Props<T extends FieldValues, D> {
  data: D;
  editable?: boolean;
  control: Control<T>;
  initialCase?: boolean;
}

function DataDetails<T extends FieldValues, D extends object>({
  editable = true,
  data,
  control,
}: Props<T, D>) {
  const filteredData = useMemo(() => {
    const sanitizedData = Object.fromEntries(
      Object.entries(data).map(([key, value]) => [key, value])
    );

    return Object.entries(sanitizedData)
      .filter(([key]) => key !== 'id')
      .map(
        ([key, value]) =>
          value.type !== 'hidden' && (
            <GridItem className="space-y-1" key={key}>
              <Text fontSize="sm" fontWeight="normal" color="blackAlpha.700">
                {key === 'nin' || key === 'bvn' ? (
                  <>
                    <FormattedMessage id={key} /> {'('}
                    <FormattedMessage id="for_registered_business" />
                    {')'}
                  </>
                ) : (
                  <FormattedMessage id={key} />
                )}
              </Text>
              {key.includes('description') || key.includes('address') ? (
                <Textarea
                  control={control}
                  isReadOnly={!editable}
                  defaultValue={value.value ?? ''}
                  rules={value.rules}
                  name={key as Path<T>}
                  fontSize="small"
                  // bgColor="blackAlpha.200"
                  color="#151515"
                />
              ) : value.type === 'select' ? (
                key.includes('country') ? (
                  <CountrySelect
                    name={key as Path<T>}
                    value={value.value ?? ''}
                    defaultValue={value.value ?? ''}
                    placeholder="Select Country"
                  />
                ) : (
                  <Select
                    control={control}
                    placeholder={value.placeholder}
                    rules={value.rules}
                    defaultValue={value.value ?? ''}
                    name={key as Path<T>}
                  >
                    {/* Using only bank code to get the selected bank */}
                    {key === 'bank_code' ? (
                      <ListBanksOptions />
                    ) : (
                      value.options.map((option: string) => (
                        <option key={option} value={option}>
                          <FormattedMessage id={option} />
                        </option>
                      ))
                    )}
                  </Select>
                )
              ) : (
                <Input
                  type={value.type}
                  control={control}
                  name={key as Path<T>}
                  isReadOnly={!editable}
                  isDisabled={value.isDisbaled}
                  defaultValue={value.value ?? ''}
                  placeholder={value.placeholder}
                  rules={value.rules}
                  fontSize="small"
                  // bgColor="blackAlpha.200"
                  color="#151515"
                />
              )}
            </GridItem>
          )
      );
  }, [control, data, editable]);

  return filteredData;
}

export default DataDetails;
