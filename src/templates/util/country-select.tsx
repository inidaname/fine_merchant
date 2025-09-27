"use client";

import React, { useEffect, useState } from "react";

import country from "country-list";
import { useFormContext } from "react-hook-form";

import { Select } from "@components";

interface Props<T> {
  data?: T;
  name: Path<T>;
  value: string | null;
  placeholder?: string;
  rules?: RegisterOptions<T>;
  defaultValue?: PathValue<T>;
}

interface CountryList {
  name: string;
  code: string;
}

function CountrySelect<T extends FieldValues>({
  name,
  placeholder,
  defaultValue,
  rules,
}: Props<T>) {
  const { control } = useFormContext<T>();
  const [names, setNames] = useState<CountryList[]>();

  useEffect(() => {
    const countryObject = country.getCodeList();
    const countryList: CountryList[] = Object.keys(countryObject).map(
      (key) => ({ name: countryObject[key], code: key })
    );

    setNames(countryList);
  }, []);

  return (
    <Select
      control={control}
      placeholder={placeholder}
      rules={rules}
      defaultValue={defaultValue}
      name={name}
    >
      {names &&
        names.map((option) => (
          <option key={option.code} value={option.name}>
            {option.name}
          </option>
        ))}
    </Select>
  );
}

export default CountrySelect;
