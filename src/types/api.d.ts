interface APIDataType<T> {
  data: T;
  statusCode: number;
  status: 'success' | 'error';
  message: string;
}

interface ListType<T> extends APIDataType<T[]> {
  meta: {
    limit: number;
    page: number;
    totalItems: number;
    totalPages: number;
  };
}
interface UserModel {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone_number: string;
  password: string;
  created_at: string | Date;
}

interface AuthData<T> {
  user: T;
  token: string;
}

interface RolesModel extends RolesInput {
  id: string;
}

interface MetricChart {
  name: string;
  value: number;
}

interface TransactionsChannel {
  bank_details: number;
  bank_transfer: number;
  card: number;
}

interface Metrics {
  last_6_months_transactions: MetricChart[];
  monthly_transactions: MetricChart[];
  total_failed_payment: number;
  total_payins_transactions: number;
  total_payins_amount: number;
  total_payments: number;
  total_payout_transactions: number;
  total_payout_amount: number;
  total_successful_payment: number;
  total_transactions: number;
  transactions_by_channel: TransactionsChannel;
  weekly_transactions: MetricChart[];
  yearly_transactions: MetricChart[];
}

interface Business {
  id: string;
  business_id: string;
  business_type: string;
  business_name: string;
  rc_number: string;
  tin: string;
  registration_type: string;
  business_description: string;
  country: string;
  environment: 'SANDBOX' | 'LIVE' | null;
  phone_number: string;
  general_email: string;
  support_email: string;
  dispute_email: string;
  business_projection_currency: string;
  business_projection_value: number;
  currency: string;
  category: string;
  callback_url: string;
  setup_url: string;
  business_website_url: string;
  nin: string;
  logo: string;
  incorporation_date: string;
  status: string;
  created_at: string;
  updated_at: string;
  wallet_type: string;
  bank_account_number: string;
  bank_name: string;
  currency: string;
  bank_code: string;
  bvn: string;
  shareholder_status: string;
  required_shareholders: number;
  submitted_shareholders: number;
  verified_shareholders: number;
  rejected_shareholders: number;
}

interface Transactions {
  amount: 100;
  balance_after: 100;
  balance_before: 0;
  category: 'CREDIT_CUSTOMER_WALLET';
  currency: 'NGN';
  description: null;
  destination: null;
  environment: 'SANDBOX';
  id: '971dc221-738c-4510-803b-e4707a7b564d';
  merchant_id: 'd0c70a28-1023-484e-849f-3fb41cee743b';
  metadata: 'eyJyZWFzb24iOiAiZm9yIGNvbXBsZXRpb24gb2YgdGFzayJ9';
  receiver_name: null;
  reference: 'TXN-1737402570-5fa6da91ab619739';
  sender_name: null;
  status: 'COMPLETED';
  type: 'CREDIT' | 'DEBIT';
}

interface BankList {
  code: string;
  name: string;
}

interface AcctDetail {
  bankCode: string;
  accountName: string;
  accountNumber: string;
}

interface MerchantAddress {
  id: string;
  house_number: number;
  street_name: string;
  country: string;
  nearest_landmark: string;
  state: string;
  lga: string;
  lcda: string;
  city: string;
  merchant_id: string;
  user_id: string;
  created_at: string;
  updated_at: string;
}

interface MerchantShareholder {
  id: string;
  merchant_id: string;
  first_name: string;
  last_name: string;
  middle_name: string;
  email: string;
  phone_number: string;
  role: string;
  title: string;
  address: string;
  bvn: string;
  shares_owned: number;
  id_type: string;
  file_url_string: string;
  nationality: string;
  dob: string;
  created_at: string;
  updated_at: string;
}

interface APIKeyDetails {
  id: string;
  merchant_id: string;
  environment: 'SANDBOX' | 'LIVE' | null;
  public_key: string;
  secret_key: string;
  is_active: boolean;
  created_by: string;
  created_at: string;
  updated_at: string;
}

interface MerchantDocs {
  id: string;
  merchant_id: string;
  document_type: string;
  document_url: string;
  created_at: string;
  updated_at: string;
}

interface InviteDetail {
  accepted_at: null | string;
  created_at: string;
  expires_at: string;
  id: string;
  invitation_token: string;
  invited_by: string;
  invited_email: string;
  inviter_email: string;
  inviter_name: string;
  merchant_id: string;
  role_id: string;
  role_name: string;
  updated_at: string;
}

interface MerchantWallet {
  id: string;
  merchant_id: string;
  environment: 'SANDBOX' | 'LIVE' | null;
  currency: string;
  bank_name: string;
  bank_code: string;
  account_name: string;
  account_number: string;
  updated_at: string;
  created_at: string;
  booked_balance: number;
  available_balance: number;
  status: string;
  updated: boolean;
  wallet_type: string;
  user_id: string;
}

interface AccountWalletData {
  id: string;
  merchant_id: string;
  environment: 'SANDBOX' | 'LIVE' | null;
  currency: string;
  bank_name: string;
  bank_code: string;
  account_name: string;
  account_number: string;
  updated_at: string;
  created_at: string;
  booked_balance: number;
  available_balance: number;
  status: string;
  updated: false;
  user_id: string;
  account_type: 'WALLET' | 'STATIC' | 'DYNAMIC';
  expiry_time: string;
  account_category: 'CUSTOMER' | 'MERCHANT';
}

interface AWMetric {
  todays_transaction_count: number;
  current_month_volume: number;
  active_user_wallets_count: number;
  active_sending_wallets_in_transactions: number;
  active_receiving_wallets_in_transactions: number;
}

interface NewIss {
  success: true;
  message: 'merchant retrieved successfully';
  data: {
    id: 'd0c70a28-1023-484e-849f-3fb41cee743b';
    category: 'Fashion';
    business_name: 'Acme Enterprises Ltd';
    business_description: 'We specialize in selling Hausa traditional caps.';
    environment: 'SANDBOX';
    phone_number: '+2348012345678';
    general_email: 'info@abc-enterprises.com';
    support_email: 'support@abc-enterprises.com';
    dispute_email: 'disputes@abc-enterprises.com';
    cac_document: 'https://s3.example.com/documents/acme-cac-certificate.pdf';
    memart: 'https://s3.example.com/documents/acme-memorandum.pdf';
    utility_bill: 'https://s3.example.com/documents/acme-utility-bill.pdf';
    callback_url: 'https://abc-enterprises.com/callback';
    sandbox_callback_url: 'https://workflow.finecore.co/webhook-test/71652610-7685-4403-88b6-de3aa05c7764';
    business_website_url: 'https://abc-enterprises.com';
    logo: 'https://abc-enterprises.com/logo.png';
    status: 'VERIFIED';
    shareholder_status: '';
    required_shareholders: 0;
    submitted_shareholders: 3;
    verified_shareholders: 0;
    rejected_shareholders: 0;
    created_at: '0001-01-01T00:00:00Z';
    updated_at: '0001-01-01T00:00:00Z';
  };
}
