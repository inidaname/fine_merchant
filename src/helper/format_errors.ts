export const formatErrorMessages = (errorString: string) => {
  return errorString
    .replace(/\.$/, '')
    .split(/[;\.]/)
    .map((msg) => {
      const [field, message] = msg.split(':');
      if (!field || !message) return null;

      const formattedField = field
        .trim()
        .split('_')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');

      return `${formattedField}: ${message.trim()}`;
    })
    .filter(Boolean);
};
