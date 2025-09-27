'use client';

import React, { useEffect, useState } from 'react';

import { Button } from '@components';

declare global {
  interface Window {
    Connect?: new (options: object) => { setup: () => void; open: () => void };
  }
}

interface Props {
  merchant_id: string;
}

const DojahWidget: React.FC<Props> = ({ merchant_id }) => {
  const [scriptLoaded, setScriptLoaded] = useState(false);

  useEffect(() => {
    if (document.querySelector(`script[src="https://widget.dojah.io/widget.js"]`)) {
      setScriptLoaded(true);
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://widget.dojah.io/widget.js';
    script.async = true;
    script.onload = () => setScriptLoaded(true);

    document.head.appendChild(script);
  }, []);

  const openDojahWidget = () => {
    if (!scriptLoaded || !window.Connect) {
      console.error('Dojah script is not loaded yet.');
      return;
    }

    const options = {
      app_id: '68075e1907b3a4d73036f15c', // Replace with your actual app_id
      p_key: 'prod_pk_5IZHveG3biXe5tOZylbGmsYrM',
      type: 'custom',
      // user_data: {
      //   first_name: 'John', // Optional
      //   last_name: 'Doe', // Optional
      //   dob: '1990-01-01', // YYYY-MM-DD Optional
      //   residence_country: 'NG',
      //   email: 'john.doe@example.com', // Optional
      // },
      metadata: {
        merchant_id,
      },
      config: {
        widget_id: '68075e1907b3a4d73036f15c',
      },
      onSuccess: function (response: object) {
        console.log('Success', response);
      },
      onError: function (err: object) {
        console.error('Error', err);
      },
      onClose: function () {
        console.log('Widget closed');
      },
    };

    const connect = new window.Connect(options);
    connect.setup();
    connect.open();
  };

  return (
    <Button
      width="fit-content"
      borderColor="blackAlpha.900"
      borderWidth="thin"
      fontWeight="light"
      rounded="md"
      // className="hover:bg-gray-300/50"
      px="4"
      py="2"
      onClick={openDojahWidget}
    >
      Verify KYB with Dojah
    </Button>
  );
};

export default DojahWidget;
