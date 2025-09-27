/* eslint-disable @typescript-eslint/no-unused-vars */
import { combineReducers } from '@reduxjs/toolkit';
import { persistReducer } from 'redux-persist';
// import storage from "redux-persist/lib/storage";
import createWebStorage from 'redux-persist/lib/storage/createWebStorage';

import { apiSlice } from '@services/apiSlice';

import authSlice from './auth-slice';
import businessDetail from './business-detail';
import businessStepSlice from './business-steps-slice';
import businessType from './business-type-slice';
import filledSteps from './form-filled-steps';
import formLoading from './form-loading-slice';
import validation from './form-validation-slice';
import formDatasSlice from './formdata-slice';
import invite from './invite-slice';
import notifyVerifyLogin from './notify-verify-login';
import sendMoneySlice from './sendmoney-slice';
import merchants from './set-merchant-slice';
import envSlice from './switch-live';

const createNoopStorage = () => {
  return {
    getItem(_key: string) {
      return Promise.resolve(null);
    },
    setItem(_key: string, value: string) {
      return Promise.resolve(value);
    },
    removeItem(_key: string) {
      return Promise.resolve();
    },
  };
};

const storage = typeof window !== 'undefined' ? createWebStorage('local') : createNoopStorage();

export const allReducers = {
  auth: authSlice,
  businessStep: businessStepSlice,
  busenssDetial: businessDetail,
  filledSteps: filledSteps,
  businessFormData: formDatasSlice,
  validation: validation,
  formLoading,
  sendMoney: sendMoneySlice,
  selectedMerchant: merchants,
  env_mode: envSlice,
  businessType,
  invite,
  notifyVerifyLogin,
};

const persistConfig = {
  key: 'root',
  storage,
  blacklist: [apiSlice.reducerPath],
};

export const rootReducers = combineReducers({
  [apiSlice.reducerPath]: apiSlice.reducer,
  ...allReducers,
});

export default persistReducer(persistConfig, rootReducers);
