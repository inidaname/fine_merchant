'use client';

import React, { useEffect, useState } from 'react';

import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis } from 'recharts';

import { Button, HStack, Text, VStack } from '@components';

interface MetricChart {
  name: string;
  value: number;
}

interface Metrics {
  yearly_transactions?: MetricChart[];
  monthly_transactions?: MetricChart[];
  weekly_transactions?: MetricChart[];
  last_6_months_transactions?: MetricChart[];
}

interface Props {
  data: Metrics | undefined;
  isLoading: boolean;
}

type ChartRange = 'annual' | 'half-year' | 'month' | 'week';

const TransactionsChart: React.FC<Props> = ({ data }) => {
  const [timeFilter, setTimeFilter] = useState<ChartRange>('annual');
  const [chart, setChart] = useState<MetricChart[]>([]);

  const handleFilterChange = (filter: ChartRange) => {
    setTimeFilter(filter);
  };

  useEffect(() => {
    if (!data) return;

    const filterMapping: Record<ChartRange, MetricChart[] | undefined> = {
      annual: data.yearly_transactions,
      month: data.monthly_transactions,
      week: data.weekly_transactions,
      'half-year': data.last_6_months_transactions,
    };

    setChart(filterMapping[timeFilter] || []);
  }, [timeFilter, data]);

  const handleExportPDF = async () => {
    const { jsPDF } = await import('jspdf');
    const autoTable = (await import('jspdf-autotable')).default;

    const pdf = new jsPDF();
    pdf.text('Transactions Report', 14, 10);

    autoTable(pdf, {
      startY: 20,
      head: [['Month', 'Transaction Value']],
      body: chart.map((entry) => [entry.name, entry.value.toLocaleString()]),
      theme: 'grid',
    });

    pdf.save('transactions-report.pdf');
  };

  // if (isLoading) {
  //   return <Text>Loading transactions...</Text>;
  // }

  // if (!chart.length) {
  //   return <Text>No transaction data available</Text>;
  // }

  return (
    <VStack spacing={4} align="stretch">
      <HStack justify="space-between">
        <Text fontSize="sm" fontWeight="bold">
          Transactions
        </Text>
        <HStack>
          {(['annual', 'half-year', 'month', 'week'] as ChartRange[]).map((range) => (
            <Button
              key={range}
              size="sm"
              colorScheme="gray"
              aria-label={`Filter for ${range}`}
              onClick={() => handleFilterChange(range)}
              variant={timeFilter === range ? 'outline' : 'ghost'}
            >
              {range === 'annual'
                ? '12 Months'
                : range === 'half-year'
                ? '6 Months'
                : range === 'month'
                ? '30 Days'
                : '7 Days'}
            </Button>
          ))}
        </HStack>
        <Button size="sm" colorScheme="gray" variant="outline" onClick={handleExportPDF}>
          Export PDF
        </Button>
      </HStack>

      <div id="chart">
        <ResponsiveContainer width="99%" height={300}>
          <AreaChart data={chart} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#FFA5003F" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#FF9F290F" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="name" tickLine={false} />
            <Tooltip labelClassName="text-sm text-center text-gray-400" />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#FFA500"
              fillOpacity={1}
              fill="url(#colorValue)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </VStack>
  );
};

export default TransactionsChart;
