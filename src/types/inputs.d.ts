interface UserInput {
  email: string;
  first_name: string;
  last_name: string;
  password: string;
  phone_number: string;
  business_name: string;
  business_category?: string;
  // bvn: string;
}

interface OTPInput {
  token: string;
  new_password: string;
}

interface EmailRecovery {
  email: string;
}

interface MerchantInput {
  business_type: string;
  business_name: string;
  rc_number: string;
  tin: string;
  registration_type: string;
  business_description: string;
  country: string;
  phone_number: string;
  general_email: string;
  support_email: string;
  dispute_email: string;
  business_projection_currency: string;
  business_projection_value: number;
  category: string;
  callback_url: string;
  setup_url: string;
  business_website_url: string;
  bvn: string;
  bank_account_number: string;
  bank_name: string;
  bank_code: string;
  logo: string;
  incorporation_date: string;
}

interface MerchantModel extends MerchantInput {
  id: string;
  registered_address_id: string | null;
  current_address_id: string | null;
  created_at: string;
}

interface MerchantListedData {
  merchant_id: string;
  name: string;
}

interface AddressInput {
  city: string;
  country: string;
  house_number: number;
  lga: string;
  nearest_landmark: string;
  state: string;
  street_name: string;
  merchantId: string;
  id?: string;
}

interface ShareholderInput {
  address: string;
  bvn: string;
  dob: string;
  email: string;
  first_name: string;
  id_file: string;
  id_type: number;
  last_name: string;
  middle_name: string;
  nationality: string;
  phone_number: string;
  role: string;
  shares_owned: number;
  merchantId: string;
  title: string;
  id?: string;
}

interface RolesInput {
  description: string;
  role_name: string;
}

interface APIKeyInput {
  merchant_id: string;
  environment: string;
}

interface MerchantDocsInput {
  id?: string;
  document_type: string;
  document_url: string;
}

interface SendMoneyInput {
  naration: string;
  amount: string;
  accountNumber: string;
  sortCode: string;
  currency: string;
  accountName: string;
}

interface DeletDocPayload {
  id: string;
  document_url: string;
  merchant_id: string;
}

interface InviteInput {
  invite_code: string;
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  phone_number: string;
}

interface KYBFormField {
  shareholder: {
    first_name: string;
    last_name: string;
    dob: string;
    phone_number: string;
    nin: string;
    bvn: string;
    id_file: string;
  };
  business_info: {
    cac_number: string;
    business_type: string;
    business_name: string;
    registration_date: string;
    registered_address: string;
    utility_bill: string;
    cac_document: string;
    memart: string;
  };
}

interface FormFieldUpload {
  id_file: string;
  utility_bill: string;
  cac_document: string;
  memart: string;
}
