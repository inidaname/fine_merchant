import React from 'react';

import { NextPage } from 'next';

import NotificationsContainer from '@templates/notifications/notification-container';
import TopSectionLayout from '@templates/util/top-section-layout';
export const runtime = 'edge';

const Page: NextPage = () => (
  <React.Fragment>
    <TopSectionLayout heading="notifications" />
    <NotificationsContainer />
  </React.Fragment>
);

export default Page;
