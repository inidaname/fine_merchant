'use client';

import { useCallback, useEffect, useState } from 'react';

declare global {
  interface Window {
    Connect?: new (options: object) => { setup: () => void; open: () => void };
  }
}

interface UseDojahWidgetOptions {
  merchant_id: string;
}

export function useDojahWidget({ merchant_id }: UseDojahWidgetOptions) {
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

  const openWidget = useCallback(() => {
    if (!scriptLoaded || !window.Connect) {
      console.error('Dojah script is not loaded yet.');
      return;
    }

    const options = {
      app_id: '68075e1907b3a4d73036f15c',
      p_key: 'prod_pk_5IZHveG3biXe5tOZylbGmsYrM',
      type: 'custom',
      metadata: {
        merchant_id,
      },
      config: {
        widget_id: '68075e1907b3a4d73036f15c',
      },
      onSuccess: (response: object) => {
        console.log('Success', response);
      },
      onError: (err: object) => {
        console.error('Error', err);
      },
      onClose: () => {
        console.log('Widget closed');
      },
    };

    const connect = new window.Connect(options);
    connect.setup();
    connect.open();
  }, [merchant_id, scriptLoaded]);

  return {
    openWidget,
    // TODO: check implementation for script loaded
    scriptLoaded,
  };
}
