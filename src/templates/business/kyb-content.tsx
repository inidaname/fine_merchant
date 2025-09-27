'use client';

import React, { memo } from 'react';

import {
  useGetMarchantShareholderQuery,
  useGetMerchantAddressQuery,
  useGetMerchantByIdQuery,
  useGetMerchantDocumentsQuery,
} from '@services/endpoints';
import { useAppSelector } from '@store/store';

import BusinessDetailBox from './business-detail-box';

interface Props {
  merchant_id: string;
}

const Address: React.FC<Props> = ({ merchant_id }) => {
  const { data: address } = useGetMerchantAddressQuery({ merchantId: merchant_id });
  return address && <BusinessDetailBox data={address.data} title="address" />;
};

const Business: React.FC<Props> = ({ merchant_id }) => {
  const { data: merchant } = useGetMerchantByIdQuery({ merchant_id });
  return merchant && <BusinessDetailBox data={merchant.data} title="business_details" />;
};

const ShareHolder: React.FC<Props> = ({ merchant_id }) => {
  const { data: shareHolder } = useGetMarchantShareholderQuery({ merchantId: merchant_id });
  return shareHolder && <BusinessDetailBox data={shareHolder.data} title="shareholder" />;
};

const DocsList: React.FC<Props> = ({ merchant_id }) => {
  const { data: docs } = useGetMerchantDocumentsQuery({ merchant_id });
  return docs && <BusinessDetailBox data={docs.data} title="documents" merchant_id={merchant_id} />;
};

const KYBContent: React.FC = () => {
  const { merchant } = useAppSelector((state) => state.selectedMerchant);

  if (!merchant) {
    return <></>;
  }

  return (
    <React.Fragment>
      <Business merchant_id={merchant.merchant_id} />
      <Address merchant_id={merchant.merchant_id} />
      <ShareHolder merchant_id={merchant.merchant_id} />
      <DocsList merchant_id={merchant.merchant_id} />
    </React.Fragment>
  );
};

export default memo(KYBContent);
