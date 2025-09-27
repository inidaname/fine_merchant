export const OPTIONAL_FEILDS = [
  'registration_type',
  'rc_number',
  'tin',
  'incorporation_date',
  'business_projection_currency',
];

export const MerchantInputForm = {
  // business_model: "Business Model",
  business_type: {
    value: '',
    rules: { required: 'Business type must be provided' },
    options: ['registered', 'unregistered'],
    type: 'select',
    placeholder: 'Select an answer',
  },
  registration_type: {
    // For only registered
    value: '',
    rules: { required: 'Registration type must be provided' },
    type: 'select',
    options: ['Limited Liability', 'PLC', 'other'],
    placeholder: 'Select registration type',
  },
  rc_number: {
    // For only registered
    value: '',
    rules: { required: 'RC number must be provided' },
    type: 'text',
  },
  business_name: {
    value: '',
    rules: { required: 'Name of the organization must be provided' },
    type: 'text',
    placeholder: 'Name of the organisation',
  },
  category: {
    value: '',
    rules: { required: 'Business type must be selected' },
    type: 'select',
    placeholder: 'Type of business',
    options: ['Fashion', 'Finance', 'FinTech', 'Bank'],
  },
  business_description: {
    value: '',
    rules: { required: undefined },
    type: 'text',
  },
  tin: {
    // For only registered
    value: '',
    rules: { required: 'Tax Identification Number must be provided' },
    type: 'text',
  },
  incorporation_date: {
    // For only registered
    value: '',
    rules: { required: 'Incorporation date must be provided' },
    type: 'date',
  },
  country: {
    value: '',
    rules: { required: 'Country must be provided' },
    type: 'select',
    options: [],
  },
  general_email: {
    value: '',
    rules: { required: 'General email must be provided' },
    type: 'email',
  },
  support_email: {
    value: '',
    // rules: { required: 'Support email must be provided' },
    type: 'email',
  },
  dispute_email: {
    value: '',
    // rules: { required: 'Dispute email must be provided' },
    type: 'email',
  },
  phone_number: {
    value: '',
    rules: { required: 'A Phone number must be provided' },
    type: 'text',
  },
  business_projection_currency: {
    // For only registered
    value: '',
    // rules: { required: 'Business projection currency must be provided' },
    type: 'select',
    placeholder: 'Select a Currency',
    options: ['NGN', 'GHC'],
  },
  business_projection_value: {
    value: 0,
    // rules: { required: '' },
    type: 'select',
    placeholder: 'Select a Range',
    options: ['$0 to $499,999', '$500,000 to $1,000,000', '$1,000,000 above'],
  },
  business_website_url: {
    value: '',
    // rules: { required: 'A Business URL must be provided' },
    type: 'text',
    placeholder: 'www.something.you',
  },
  callback_url: {
    value: '',
    // rules: { required: undefined },
    type: 'text',
  },
  setup_url: {
    value: '',
    // rules: { required: undefined },
    type: 'text',
  },
  // nin: {
  //   value: '',
  //   rules: { required: 'Numbers and Value must be provided' },
  //   type: 'text',
  // },
  bank_name: {
    value: '',
    // rules: { required: undefined },
    type: 'hidden',
    options: [],
  },
  bank_account_number: {
    value: '',
    // rules: { required: 'Bank Account Number must be provided' },
    type: 'text',
  },
  account_name: {
    value: '',
    // rules: { required: 'Bank Account Name must be provided' },
    type: 'text',
    isDisbaled: true,
  },
  bank_code: {
    value: '',
    // rules: { required: 'Bank must be selected' },
    type: 'select',
    options: [],
  },
  bvn: {
    value: '',
    rules: { required: '' },
    type: 'text',
  },
  // registration_address: {
  //   value: '',
  //   rules: { required: '' },
  //   type: 'text',
  // },
  // current_address: {
  //   value: '',
  //   rules: { required: '' },
  //   type: 'text',
  // },
  // business_website_url: {
  //   value: '',
  //   rules: { required: 'Business website is required' },
  //   type: 'text',
  // },
  // category: {
  //   value: '',
  //   rules: { required: 'Select a category' },
  //   type: 'select',
  //   options: ['ecommerce', 'fintech', 'bank', 'other'],
  //   placeholder: 'Select a category',
  // },
  logo: {
    value: 'Not provided',
    // rules: { required: "add a logo of your organization" },
    type: 'hidden',
  },
};

export const AddressFormInput = {
  house_number: {
    value: '',
    // rules: { required: "A Phone number must be provided" },
    type: 'number',
  },
  street_name: {
    value: '',
    // rules: { required: "A Phone number must be provided" },
    type: 'text',
  },
  country: {
    value: '',
    rules: { required: 'Country must be provided' },
    type: 'select',
    placeholder: 'Select Country',
    options: [],
  },
  nearest_landmark: {
    value: '',
    // rules: { required: "A Phone number must be provided" },
    type: 'text',
  },
  state: {
    value: '',
    // rules: { required: "A Phone number must be provided" },
    type: 'text',
  },
  lga: {
    value: '',
    // rules: { required: "A Phone number must be provided" },
    type: 'text',
  },
  city: {
    value: '',
    // rules: { required: "A Phone number must be provided" },
    type: 'text',
  },
  lcda: {
    value: '',
    // rules: { required: "A Phone number must be provided" },
    type: 'text',
  },
};

export const ShareholderFormInput = {
  first_name: {
    value: '',
    rules: { required: 'A Phone number must be provided' },
    type: 'text',
  },
  last_name: {
    value: '',
    // rules: { required: "A Phone number must be provided" },
    type: 'text',
  },
  middle_name: {
    value: '',
    // rules: { required: "A Phone number must be provided" },
    type: 'text',
  },
  phone_number: {
    value: '',
    // rules: { required: "A Phone number must be provided" },
    type: 'text',
  },
  // role: {
  //   value: "",
  //   // rules: { required: "A Phone number must be provided" },
  //   type: "text",
  // },
  address: {
    value: '',
    // rules: { required: "A Phone number must be provided" },
    type: 'text',
  },
  bvn: {
    value: '',
    // rules: { required: "A Phone number must be provided" },
    type: 'text',
  },
  shares_owned: {
    value: '',
    // rules: { required: "A Phone number must be provided" },
    type: 'text',
  },
  // type_of_id: {
  //   value: "",
  //   // rules: { required: "A Phone number must be provided" },
  //   type: "text",
  // },
  // file_name: {
  //   value: '',
  //   // rules: { required: "A Phone number must be provided" },
  //   type: 'text',
  // },
  nationality: {
    value: '',
    // rules: { required: "A Phone number must be provided" },
    type: 'text',
  },
  id_type: {
    value: '',
    // rules: { required: "A Phone number must be provided" },
    type: 'select',
    options: ['Drivers License', 'Internation Passport', 'National ID', 'Voters Card', 'NIN'],
  },
  dob: {
    value: '',
    // rules: { required: "A Phone number must be provided" },
    type: 'date',
  },
  email: {
    value: '',
    type: 'email',
  },
};
