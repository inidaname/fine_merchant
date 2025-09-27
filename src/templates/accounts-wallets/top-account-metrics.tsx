'use client';
import React, { memo } from 'react';

import { FormattedMessage, FormattedNumber } from 'react-intl';

import { Box, Stack, Text } from '@components';
import { RemixiconComponentType, RiGroupLine } from '@constant/other-icons';
import { useGetAccountsMetricQuery } from '@services/endpoints';
import { useAppSelector } from '@store/store';

interface Props {
  data?: null;
  content: {
    text: string;
    defaultText?: string;
  };
  figure: { value: number; format?: 'decimal' | 'currency' | 'unit' | 'percent' };
  Icon?: RemixiconComponentType;
}

const MetricDisplay: React.FC<Props> = ({ content, figure, Icon }) => {
  return (
    <Box
      borderColor="blackAlpha.300"
      className="border h-[132px] w-full rounded md:flex-1 md:h-full px-6 py-6 space-y-1"
    >
      {Icon ? <Icon size="28px" /> : <Box height="28px" width="28px" />}
      <Text fontSize="xs" textTransform="uppercase" fontWeight="light">
        <FormattedMessage id={content.text} defaultMessage={content.defaultText} />
      </Text>
      <Text fontWeight="bold" fontSize="xl">
        <FormattedNumber
          style={figure.format}
          value={figure.value}
          currencySign={figure.format === 'currency' ? 'accounting' : undefined}
          currency="ngn"
          currencyDisplay="narrowSymbol"
          // maximumSignificantDigits={2}
          maximumFractionDigits={2}
          notation="compact"
        />
      </Text>
    </Box>
  );
};

const TopAccountMetrics: React.FC = () => {
  const { merchant } = useAppSelector((state) => state.selectedMerchant);
  const { data } = useGetAccountsMetricQuery(merchant?.merchant_id ?? '');
  return (
    <Stack className="w-full md:h-[132px]" spacing="16px">
      <MetricDisplay
        Icon={RiGroupLine}
        figure={{ value: data?.data.active_user_wallets_count ?? 0 }}
        content={{ text: 'clients', defaultText: 'Clients' }}
      />
      <MetricDisplay
        figure={{ value: data?.data.active_receiving_wallets_in_transactions ?? 0 }}
        content={{ text: 'active_wallets', defaultText: 'Active Wallets' }}
      />
      <MetricDisplay
        figure={{ value: data?.data.current_month_volume ?? 0, format: 'currency' }}
        content={{ text: 'monthly_volume', defaultText: 'Monthly Volume' }}
      />
      <MetricDisplay
        figure={{ value: data?.data.todays_transaction_count ?? 0 }}
        content={{ text: 'daily_transactions', defaultText: 'Daily Transactions' }}
      />
    </Stack>
  );
};

export default memo(TopAccountMetrics);
