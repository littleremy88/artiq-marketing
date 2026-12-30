/** Platform take-rate — keep in sync with artiq-the-art-scroll stripe-create-payment */
export const PLATFORM_FEE_PERCENT = 8;

/** Share of the sale price that goes to the artist. */
export const ARTIST_SHARE_PERCENT = 100 - PLATFORM_FEE_PERCENT;

export const platformFeeOn = (price: number): number =>
  (price * PLATFORM_FEE_PERCENT) / 100;

export const formatUsd = (amount: number): string =>
  amount.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: Number.isInteger(amount) ? 0 : 2,
  });
