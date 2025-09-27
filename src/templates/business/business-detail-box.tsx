'use client';

import React, { useMemo } from 'react';

import { RiDeleteBin2Line } from '@remixicon/react';
import { FormattedDate, FormattedMessage } from 'react-intl';

import { Box, Divider, Grid, GridItem, Heading, HStack, IconButton, Link, Text } from '@components';
import { useDeleteDocumentMutation } from '@services/endpoints';
import { useAppSelector } from '@store/store';

interface Props {
  title: string;
  data: object | object[];
  merchant_id?: string;
}

const omitDetails = [
  'id',
  'environment',
  'updated_at',
  'created_at',
  'file_url_string',
  'id_type',
  'bank_code',
];

const translatable = ['company_registration', 'bank_statement', 'tax_certificate'];

const DeleteDocComp: React.FC<Omit<DeletDocPayload, 'merchant_id'>> = ({ ...doc }) => {
  const [deleteDoc] = useDeleteDocumentMutation();
  const { merchant } = useAppSelector((state) => state.selectedMerchant);
  const deleteDocument = async () => {
    if (merchant?.merchant_id) {
      await deleteDoc({ ...doc, merchant_id: merchant.merchant_id })
        .unwrap()
        .then((result) => console.log(result))
        .catch((err) => console.log(err));
    }
  };

  return (
    <IconButton
      size="sm"
      aria-label="button"
      color="red.600"
      fontSize="md"
      icon={<RiDeleteBin2Line />}
      onClick={deleteDocument}
    />
  );
};

const BusinessDetailBox: React.FC<Props> = ({ title, data }) => {
  const dataField = useMemo(() => {
    if (Array.isArray(data)) {
      const details = data.map((detail) => {
        console.log(detail);
        return Object.keys(detail).map((key) =>
          title === 'documents'
            ? !(key.includes('_id') || omitDetails.includes(key)) && (
                <GridItem key={key}>
                  <Text fontWeight="medium" color="blackAlpha.800" fontSize="md">
                    <FormattedMessage id={key} />
                  </Text>
                  {key.includes('url') ? (
                    <HStack>
                      <Link href={detail[key]} color="blackAlpha.600" fontSize="md" target="_blank">
                        Preview
                      </Link>
                      <DeleteDocComp document_url={detail[key]} id={detail['id']} />
                    </HStack>
                  ) : translatable.includes(detail[key]) ? (
                    <Text color="blackAlpha.600" fontSize="md">
                      <FormattedMessage id={detail[key]} />
                    </Text>
                  ) : (
                    detail[key]
                  )}
                </GridItem>
              )
            : !(key.includes('_id') || omitDetails.includes(key)) && (
                <GridItem key={key}>
                  <Text fontWeight="medium" color="blackAlpha.800" fontSize="md">
                    <FormattedMessage id={key} />
                  </Text>
                  <Text color="blackAlpha.600" fontSize="md">
                    {key.includes('date') ? (
                      <FormattedDate value={detail[key]} dateStyle="medium" />
                    ) : translatable.includes(detail[key]) ? (
                      <FormattedMessage id={detail[key]} />
                    ) : (
                      detail[key]
                    )}
                  </Text>
                </GridItem>
              )
        );
      });

      return details;
    }

    const feilds = Object.assign(data, {} as Record<string, string>);
    const details = Object.keys(feilds).map(
      (key) =>
        !(key.includes('_id') || omitDetails.includes(key)) && (
          <GridItem key={key}>
            <Text fontWeight="medium" color="blackAlpha.800" fontSize="md">
              <FormattedMessage id={key} />
            </Text>
            <Text color="blackAlpha.600" fontSize="md">
              {key.includes('date') || key === 'dob' ? (
                <FormattedDate value={feilds[key]} dateStyle="medium" />
              ) : translatable.includes(feilds[key]) ? (
                <FormattedMessage id={feilds[key]} />
              ) : (
                feilds[key]
              )}
            </Text>
          </GridItem>
        )
    );

    return details;
  }, [data, title]);

  return (
    <Box className="w-full p-8 rounded-md border shadow-base space-y-6">
      <Heading fontSize="sm">
        <FormattedMessage id={title} />
      </Heading>
      <Divider />
      <Grid className="w-4/5 mx-auto" templateColumns="repeat(2, 1fr)" gap={6}>
        {dataField}
      </Grid>
    </Box>
  );
};

export default BusinessDetailBox;
