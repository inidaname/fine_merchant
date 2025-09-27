"use client";

import React from "react";

import { CacheProvider } from "@chakra-ui/next-js";
import { ChakraProvider } from "@chakra-ui/react";
import { IntlProvider } from "react-intl";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";

import en from "@lang/en.json";
import { persiststore, store } from "@store/store";
import theme from "@theme/chakra";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <CacheProvider>
        <ChakraProvider theme={theme}>
          <PersistGate loading={null} persistor={persiststore}>
            <IntlProvider defaultLocale="en" locale="en" messages={en}>
              {children}
            </IntlProvider>
          </PersistGate>
        </ChakraProvider>
      </CacheProvider>
    </Provider>
  );
}
