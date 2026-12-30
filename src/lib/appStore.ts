/** Store links — Apple ID from App Store Connect / the live listing */
export const APPLE_APP_STORE_ID = "6758329160";
export const ANDROID_PACKAGE_NAME = "com.artiq.app";

/** Flip to true only after the Google Play listing is live. */
export const ANDROID_LIVE = false;

export const getIosStoreUrl = (): string =>
  `https://apps.apple.com/us/app/artiq-gallery/id${APPLE_APP_STORE_ID}`;

export const getAndroidStoreUrl = (): string | null =>
  ANDROID_LIVE
    ? `https://play.google.com/store/apps/details?id=${ANDROID_PACKAGE_NAME}`
    : null;
