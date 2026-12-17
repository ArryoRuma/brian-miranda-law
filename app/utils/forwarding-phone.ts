import { getPhoneHref, normalizePhoneDigits } from "../data/routes";

export type WebsitePhone = {
  display: string;
  href: string;
};

function normalizeUsNumber(number: string) {
  const digits = normalizePhoneDigits(number);
  if (digits.length === 10) return `1${digits}`;
  return /^1\d{10}$/.test(digits) ? digits : undefined;
}

// Google supplies both display and dialable numbers. Keep them in sync.
export function resolveForwardingPhone(
  formattedNumber: string,
  mobileNumber: string
): WebsitePhone | null {
  if (typeof formattedNumber !== "string" || typeof mobileNumber !== "string") {
    return null;
  }
  if (!/^\+?[\d\s().-]+$/.test(formattedNumber)) return null;
  if (!/^\+?\d+$/.test(mobileNumber)) return null;
  const digits = normalizeUsNumber(mobileNumber);
  if (!digits || normalizeUsNumber(formattedNumber) !== digits) return null;
  return { display: formattedNumber, href: getPhoneHref(digits) };
}
