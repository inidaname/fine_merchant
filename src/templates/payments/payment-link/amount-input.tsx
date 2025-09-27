"use client";

import React, { ChangeEventHandler, memo, useState } from "react";

// import currencyCodes from "currency-codes";
import currencyToSymbolMap from "currency-symbol-map/map";
import { useFormContext } from "react-hook-form";

import {
  ChakraInput,
  FormControl,
  FormLabel,
  InputGroup,
  InputLeftAddon,
  ChakraSelect as Select,
} from "@components";

function AmountInput() {
  const { register } = useFormContext();
  const [currencySymbol, setCurrencySymbol] = useState("₦");
  // const currencies = currencyCodes.codes();
  // const selectedCurrency = watch("currency", "NGR");

  const handleCurrencyChange: ChangeEventHandler<HTMLSelectElement> = (e) => {
    setCurrencySymbol(e.target.value);
  };

  return (
    <FormControl>
      <FormLabel>Amount</FormLabel>
      <InputGroup>
        <InputLeftAddon>{currencySymbol}</InputLeftAddon>
        <ChakraInput
          type="number"
          placeholder="0.00"
          {...register("amount", { required: true })}
        />
        <Select
          {...register("currency")}
          width="auto"
          defaultValue="NGN"
          onChange={handleCurrencyChange}
        >
          {Object.keys(currencyToSymbolMap).map((code) => (
            <option
              key={code}
              selected={code === "NGN"}
              value={currencyToSymbolMap[code]}
            >
              {code}
            </option>
          ))}
        </Select>
      </InputGroup>
    </FormControl>
  );
}

export default memo(AmountInput);
