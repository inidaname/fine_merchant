/* eslint-disable @typescript-eslint/no-unused-vars */
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { Mutex } from 'async-mutex';

import { logout } from '@store/reducers/auth-slice';
import { clearDetail } from '@store/reducers/business-detail';
import { clearStep } from '@store/reducers/business-steps-slice';
import { clearFilledSteps } from '@store/reducers/form-filled-steps';
import { clearValidation } from '@store/reducers/form-validation-slice';
import { clearFormData } from '@store/reducers/formdata-slice';
import { resetNotification } from '@store/reducers/notify-verify-login';
import { clearSelectedMerchant } from '@store/reducers/set-merchant-slice';
import { clearEnvState } from '@store/reducers/switch-live';
import { getSessionToken } from '@utils/session-manager';

const mutex = new Mutex();

const baseQuery = fetchBaseQuery({
  baseUrl: process.env.API_URL,
  mode: 'cors',

  prepareHeaders: (headers, { endpoint }) => {
    // headers.set('Accept', 'application/json');
    const token = getSessionToken();

    if (token) {
      headers.set('authorization', `Bearer ${token}`);
    }
    // headers.set('Content-Type', 'application/json');

    return headers;
  },
});

const baseQueryWithReauth: IReAuth = async (args, api, extraOption) => {
  await mutex.waitForUnlock();
  // eslint-disable-next-line prefer-const
  let result = await baseQuery(args, api, extraOption);

  if (result.error && result.error.status === 401) {
    api.dispatch(clearFormData());
    api.dispatch(clearDetail());
    api.dispatch(clearFilledSteps());
    api.dispatch(clearValidation());
    api.dispatch(clearStep());
    api.dispatch(clearEnvState());
    api.dispatch(clearSelectedMerchant());
    api.dispatch(clearValidation());
    api.dispatch(resetNotification());
    api.dispatch(apiSlice.util.resetApiState());
    api.dispatch(logout());
  }

  return result;
};

export const apiSlice = createApi({
  reducerPath: 'baseAPI',
  baseQuery: baseQueryWithReauth,
  tagTypes: [
    'finecore',
    'user',
    'admin',
    'payments',
    'marchant',
    'metrics',
    'apiKeys',
    'roles',
    'transactions',
    'util',
    'docs',
    'wallet',
    'accounts',
    'wallets',
  ],
  keepUnusedDataFor: 200,
  // refetchOnReconnect: true,
  endpoints: () => ({}),
});
