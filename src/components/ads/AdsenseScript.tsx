'use client';

import Script from 'next/script';

interface Props {
  clientId?: string;
}

export default function AdsenseScript({ clientId }: Props) {
  if (!clientId) return null;

  return (
    <Script
      async
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${clientId}`}
      crossOrigin="anonymous"
      strategy="lazyOnload"
    />
  );
}
