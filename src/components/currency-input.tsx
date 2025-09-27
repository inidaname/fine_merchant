import React, { useState } from 'react';

import ReactCountryFlag from 'react-country-flag';
import { useController } from 'react-hook-form';
import { FormattedMessage } from 'react-intl';
import Select, { SingleValue } from 'react-select';

import { Box, ChakraInput, FormLabel, Text } from '.';

interface CurrencyOption {
  value: string;
  label: JSX.Element;
}

interface Props<T> {
  label: string;
  name: Path<T>;
  control: Control<T>;
}

function CurrencyInput<T extends FieldValues>({ label, name, control }: Props<T>) {
  const [amount, setAmount] = useState<string>('');
  const [selectedCurrency, setSelectedCurrency] = useState<CurrencyOption | null>(null);
  const { field } = useController({ name, control });

  // Define supported currencies (Nigeria and Ghana)
  const supportedCurrencies = [
    {
      code: '₦',
      countryCode: 'NG', // Nigeria
      name: 'Nigerian Naira',
    },
    //{
    //  code: 'GH₵',
    //  countryCode: 'GH', // Ghana
    //  name: 'Ghanaian Cedi',
    //},
  ];

  // Format currency options for react-select
  const currencyOptions: CurrencyOption[] = supportedCurrencies.map((curr) => ({
    value: curr.code,
    label: (
      <Box style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <ReactCountryFlag
          countryCode={curr.countryCode}
          svg
          style={{
            width: '16px',
            height: '16px',
          }}
        />
        <span>{curr.code}</span>
      </Box>
    ),
  }));

  // Set default currency (e.g., NGN)
  const defaultCurrency = currencyOptions.find((opt) => opt.value === '₦') || null;

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAmount(e.target.value);
  };

  const handleCurrencyChange = (selectedOption: SingleValue<CurrencyOption>) => {
    setSelectedCurrency(selectedOption);
  };

  // Get the currency code prefix (e.g., NGN, GHS)
  const currencyPrefix = selectedCurrency ? selectedCurrency.value : defaultCurrency?.value || '';

  return (
    <Box
      style={{
        width: '100%',
        maxWidth: '600px',
      }}
    >
      {/* Title */}
      {label && (
        <FormLabel htmlFor={label}>
          <FormattedMessage id={label} />
        </FormLabel>
      )}

      {/* Currency Input and Selector */}
      <Box
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0px',
        }}
      >
        {/* Amount Input with Prefix (80% width) */}
        <Box
          style={{
            flex: '0.8', // 80% width for the input
            display: 'flex',
            alignItems: 'center',
            border: '1px solid #ccc',
            borderTopLeftRadius: '8px', // Curved top-left corner
            borderBottomLeftRadius: '8px', // Curved bottom-left corner
            borderTopRightRadius: '0', // Sharp top-right corner
            borderBottomRightRadius: '0', // Sharp bottom-right corner
            padding: '2px',
            height: '44px', // Set a fixed height for the input container
          }}
        >
          <Text
            as="span"
            style={{
              padding: '8px',
              fontSize: '16px',
              backgroundColor: '#f5f5f5',
              borderRight: '1px solid #ccc',
              color: '#555',
              height: '100%', // Ensure the prefix spans the full height
              display: 'flex',
              alignItems: 'center', // Vertically center the text
            }}
          >
            {currencyPrefix}
          </Text>
          <ChakraInput
            {...field}
            type="number"
            value={amount}
            onChange={handleAmountChange}
            placeholder="0.00"
            style={{
              color: amount ? 'black' : 'grey',
              border: 'none',
              padding: '8px',
              fontSize: '16px',
              fontWeight: '500',
              flex: '1',
              outline: 'none',
              height: '100%', // Ensure the input spans the full height
            }}
          />
        </Box>
        {/* Currency Selector (20% width) */}
        <Box style={{ flex: '0.2' }}>
          <Select
            value={selectedCurrency || defaultCurrency}
            onChange={handleCurrencyChange}
            options={currencyOptions}
            styles={{
              control: (provided) => ({
                ...provided,
                fontSize: '16px',
                padding: '2px',
                height: '44px', // Match the height of the input box
                minHeight: '44px', // Ensure the height doesn't shrink
                border: '1px solid #ccc',
                borderTopLeftRadius: '0', // Sharp top-left corner
                borderBottomLeftRadius: '0', // Sharp bottom-left corner
                borderTopRightRadius: '8px', // Curved top-right corner
                borderBottomRightRadius: '8px', // Curved bottom-right corner
                boxShadow: 'none',
                backgroundColor: '#f5f5f5',
                '&:hover': {
                  borderColor: '#ccc',
                },
              }),
              singleValue: (provided) => ({
                ...provided,
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }),
              indicatorSeparator: () => ({
                display: 'none', // Remove the separator
              }),
              dropdownIndicator: (provided) => ({
                ...provided,
                padding: '0 8px', // Adjust padding for the dropdown arrow
                color: '#555', // Match the color of the prefix
                '&:hover': {
                  color: '#555',
                },
              }),
              menu: (provided) => ({
                ...provided,
                marginTop: '4px', // Adjust the dropdown menu position
              }),
              option: (provided) => ({
                ...provided,
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }),
            }}
            components={{
              IndicatorsContainer: () => null, // Remove the dropdown arrow
            }}
          />
        </Box>
      </Box>
    </Box>
  );
}

export default CurrencyInput;
