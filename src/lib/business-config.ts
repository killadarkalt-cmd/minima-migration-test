/**
 * Owner-editable business details required before publication and Paymob review.
 * Every `null` value is MISSING and must be supplied by the business owner.
 * Pages render a visible "To be supplied by the owner" marker for each missing field,
 * so nothing here is invented.
 */
export interface BusinessConfig {
  legalName: string | null;
  tradeName: string;
  registrationNumber: string | null;
  taxNumber: string | null;
  address: { en: string; ar: string } | null;
  country: { en: string; ar: string } | null;
  supportEmail: string | null;
  supportPhone: string | null;
  supportPhones: string[];
  social: { label: string; href: string }[];
  supportHours: { en: string; ar: string } | null;
  /** ISO 4217 currency, e.g. "EGP". */
  currency: string | null;
  /** Refund window in days for paid plans; null until the owner decides. */
  refundWindowDays: number | null;
  /** Date the policies take effect, ISO yyyy-mm-dd. */
  policiesEffectiveDate: string | null;
  paymob: { merchantApproved: boolean; credentialsConfigured: boolean };
}

export const BUSINESS: BusinessConfig = {
  legalName: null,
  tradeName: "MINIMA",
  registrationNumber: null,
  taxNumber: null,
  address: { en: "Ismailia 1, Ismailia, Egypt", ar: "الإسماعيلية 1، الإسماعيلية، مصر" },
  country: { en: "Egypt", ar: "مصر" },
  supportEmail: "Minimaplanner@gmail.com",
  supportPhone: "01515785364",
  supportPhones: ["01515785364", "01033925364"],
  social: [
    {
      label: "Instagram",
      href: "https://www.instagram.com/minima_planner?bqrl=MTl3OThmeXo5M29yOQ==",
    },
    { label: "TikTok", href: "https://www.tiktok.com/@minima_planner" },
  ],
  supportHours: null,
  currency: "EGP",
  refundWindowDays: null,
  policiesEffectiveDate: null,
  paymob: { merchantApproved: false, credentialsConfigured: false },
};

/** Live payment is only possible when Paymob approval AND credentials AND prices exist. */
export function isPaymentLive(config: BusinessConfig, priceSet: boolean): boolean {
  return (
    config.paymob.merchantApproved &&
    config.paymob.credentialsConfigured &&
    priceSet &&
    config.currency !== null
  );
}
