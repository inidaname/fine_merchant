interface Children {
  children?: React.ReactNode;
}

type LayoutType = Readonly<Pick<Children, 'children'>>;

interface UserId {
  userId?: string;
}

type CustomButtonProps = import('@chakra-ui/react').ButtonProps;
type CustomTextProps = import('@chakra-ui/react').TextProps;
type CustomHeadingProps = import('@chakra-ui/react').HeadingProps;
type CustomStackProps = import('@chakra-ui/react').StackProps;
type CustomInputProps = import('@chakra-ui/react').InputProps;
type CustomSelectProps = import('@chakra-ui/react').SelectProps;

interface ActionProps extends CustomButtonProps {
  isError?: boolean;
  isSuccess?: boolean;
  successText?: string;
  text: string;
}

interface ListChildProps extends Pick<CustomTextProps, 'textColor'>, SummaryType {
  isLoading?: boolean;
}

interface SummaryType {
  title?: string;
  value: number;
  type?: 'currency' | null;
  isLoading?: boolean;
}

type ResponsiveValue = import('@chakra-ui/react').ResponsiveValue<
  'md' | 'sm' | 'lg' | 'xl' | '2xl' | (string & {}) | 'xs' | '3xl' | '4xl' | '5xl' | '6xl' | 'full'
>;

interface BusinessLayout {
  business_details: React.ReactNode;
  address: React.ReactNode;
  shareholder: React.ReactNode;
  business_document: React.ReactNode;
}

interface DisputeSettlementLayout {
  dispute: React.ReactNode;
  settlement: React.ReactNode;
}

interface DocumentFIle {
  type: string;
  urlOrFile: string | File;
}
