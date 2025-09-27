'use client';

import React, { memo } from 'react';

import NextLink from 'next/link';
import { FormattedDate, FormattedNumber } from 'react-intl';

import { Link, Td, Tr } from '@components';
import { RiEyeLine } from '@constant/other-icons';
import { usePathname } from '@hooks';
import TableDisplay from '@templates/util/table-display';

interface Props {
  data: AccountWalletData[];
  isLoading?: boolean;
}

const AcoutnWalletTable: React.FC<Props> = ({ data }) => {
  const pathname = usePathname();

  return (
    <TableDisplay
      variant="striped"
      headers={[
        ' ',
        'client_name',
        'balance',
        'total_transaction',
        'last_transaction',
        'type',
        'status',
        'actions',
      ]}
    >
      {data.map((item) => (
        <Tr key={item.id}>
          <Td></Td>
          <Td>{item.account_name}</Td>
          <Td>
            <FormattedNumber
              value={item.available_balance}
              style="currency"
              currencySign="accounting"
              currency="ngn"
              currencyDisplay="narrowSymbol"
              // maximumSignificantDigits={2}
              maximumFractionDigits={2}
            />
          </Td>
          <Td>
            <FormattedNumber value={item.booked_balance} />
          </Td>
          <Td>
            <FormattedDate value={item.updated_at} dateStyle="medium" />
          </Td>
          <Td>{item.account_type}</Td>
          <Td>{item.status}</Td>
          <Td>
            <Link href={`${pathname}/${item.id}`} as={NextLink}>
              <RiEyeLine size="20px" />
            </Link>
          </Td>
        </Tr>
      ))}
    </TableDisplay>
  );
};

export default memo(AcoutnWalletTable);
