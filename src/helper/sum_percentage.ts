export const getSumPercentage = (channels: TransactionsChannel) => {
  if (!channels) {
    return null;
  }
  const total = Object.values(channels).reduce((sum, value) => sum + value, 0);

  const percentages = Object.entries(channels).map(([key, value]) => ({
    channel: key,
    value,
    percentage: total !== 0 ? ((value / total) * 100).toFixed(2) : 0,
  }));

  return { total, percentages };
};
