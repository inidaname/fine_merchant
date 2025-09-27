import React from 'react';

import { NextPage } from 'next';

import { Tab, TabList, TabPanel, TabPanels, Tabs } from '@components';
import { ChargebackTabPanel, RefundsTabPanel } from '@templates/dispute-settlement';

export const runtime = 'edge';

const Page: NextPage = () => {
  return (
    <Tabs width="full" p="4" justifyContent="flex-start" alignItems="flex-start">
      <TabList>
        <Tab>Refunds</Tab>
        <Tab>Chargebacks</Tab>
      </TabList>
      <TabPanels>
        <TabPanel className="min-h-screen flex flex-col">
          <RefundsTabPanel />
        </TabPanel>
        <TabPanel className="min-h-screen flex flex-col">
          <ChargebackTabPanel />
        </TabPanel>
      </TabPanels>
    </Tabs>
  );
};

export default Page;
