export const formatKey = (key: string) => {
  return key.replace(/_/g, " ").replace(/^\w/, (c) => c.toUpperCase());
};
