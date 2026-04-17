export function shouldShowAds(): boolean {
  return process.env.NEXT_PUBLIC_ADS_ENABLED === 'true';
}

export function getAdsenseClientId(): string | undefined {
  return process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;
}
