/* eslint-disable @typescript-eslint/no-non-null-asserted-optional-chain */
'use client';

import { useEffect } from 'react';

import { NextPage } from 'next';
import { FormattedMessage } from 'react-intl';

import { Heading, Link, Text, VStack } from '@components';
import { useVerifyInviteQuery } from '@services/endpoints';
import { setInviteCode } from '@store/reducers/invite-slice';
import { useAppDispatch } from '@store/store';
import InviteRegisterForm from '@templates/forms/invite-register-form';

const InvitePage: NextPage<{ params: { code: string } }> = ({ params }) => {
  const { code } = params;
  const dispatch = useAppDispatch();
  // const route = useRouter();
  const { data, isLoading } = useVerifyInviteQuery(code);

  useEffect(() => {
    dispatch(setInviteCode(code));
    // route.replace('/register');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [code]);

  if (isLoading || !data?.data) {
    return <p>Loading invite details...</p>;
  }

  return (
    <>
      <VStack justifyContent="center" spacing="2">
        <Heading fontWeight="600" fontSize="x-large">
          <FormattedMessage id="get_started" />
        </Heading>
        <Text fontSize="small">
          <FormattedMessage id="fill_form" />
        </Text>
      </VStack>
      <InviteRegisterForm data={data?.data} />
      <Text fontSize="small" color="#888888">
        <FormattedMessage id="have_account" />{' '}
        <Link className="text-brand-700 underline" href="/login">
          <FormattedMessage id="login_here" />
        </Link>
      </Text>
    </>
  );
};

export default InvitePage;
