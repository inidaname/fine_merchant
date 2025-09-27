'use client';

import React, { useState } from 'react';

import { Box } from '@components';

import ContainerTopBar from './container-top-bar';
import NotificationsList from './notifications-list';

const NotificationsContainer: React.FC = () => {
  const [section, setSection] = useState<'all' | 'unread'>('all');
  return (
    <Box className="w-full mt-8 space-y-5">
      <ContainerTopBar section={section} setSection={setSection} />
      <NotificationsList />
    </Box>
  );
};

export default NotificationsContainer;
