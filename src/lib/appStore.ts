/** Store links — Apple ID from App Store Connect / the live listing */
export const APPLE_APP_STORE_ID = "6758329160";
export const ANDROID_PACKAGE_NAME = "com.artiq.app";

export const getIosStoreUrl = (): string | null => {
  if (!APPLE_APP_STORE_ID) return null;
  return `https://apps.apple.com/us/app/artiq-gallery/id${APPLE_APP_STORE_ID}`;
};

export const getAndroidStoreUrl = (): string =>
  `https://play.google.com/store/apps/details?id=${ANDROID_PACKAGE_NAME}`;
