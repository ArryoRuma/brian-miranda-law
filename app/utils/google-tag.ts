export const googleAnalyticsId = "G-1Q7V5SLP5M";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

type GoogleTagWindow = Pick<Window, "dataLayer" | "gtag">;

type TrackingConsent = {
  measurement: boolean;
  marketing: boolean;
};

type WebsitePhoneConversion = {
  id: string;
  label: string;
  number: string;
  onNumber: (formattedNumber: string, mobileNumber: string) => void;
};

// Queue consent before initializing any destination and return the loader ID once.
export function updateGoogleTag(
  target: GoogleTagWindow,
  consent: TrackingConsent,
  previous: TrackingConsent,
  {
    conversionId,
    conversionLabel,
    phoneConversion,
  }: {
    conversionId: string;
    conversionLabel: string;
    phoneConversion?: WebsitePhoneConversion;
  }
) {
  const inquiryId = conversionLabel.trim() ? conversionId.trim() : "";
  const phoneId = phoneConversion?.label.trim()
    ? phoneConversion.id.trim()
    : "";
  const tagId = consent.measurement
    ? googleAnalyticsId
    : consent.marketing
      ? inquiryId || phoneId
      : "";
  const started = Boolean(target.gtag);
  if (!started && !tagId) return;
  if (
    started &&
    consent.measurement === previous.measurement &&
    consent.marketing === previous.marketing
  ) {
    return;
  }

  const dataLayer = (target.dataLayer ??= []);
  const gtag = (target.gtag ??= function () {
    // The Google tag queue expects each command as an arguments object.
    // eslint-disable-next-line prefer-rest-params
    dataLayer.push(arguments);
  });
  const adsConsent = consent.marketing ? "granted" : "denied";
  gtag("consent", started ? "update" : "default", {
    analytics_storage: consent.measurement ? "granted" : "denied",
    ad_storage: adsConsent,
    ad_user_data: adsConsent,
    ad_personalization: adsConsent,
  });
  if (!started) gtag("js", new Date());
  if (consent.measurement && !previous.measurement) {
    gtag("config", googleAnalyticsId);
  }
  if (consent.marketing && !previous.marketing) {
    for (const id of new Set([inquiryId, phoneId])) {
      if (id) gtag("config", id);
    }
    if (phoneConversion && phoneId) {
      gtag("config", `${phoneId}/${phoneConversion.label.trim()}`, {
        phone_conversion_number: phoneConversion.number,
        phone_conversion_callback: phoneConversion.onNumber,
      });
    }
  }
  if (!started) return tagId;
}

export function trackInquiryConversion(
  target: GoogleTagWindow,
  consent: TrackingConsent,
  conversionId: string,
  conversionLabel: string
) {
  const id = conversionId.trim();
  const label = conversionLabel.trim();
  try {
    if (consent.measurement) {
      target.gtag?.("event", "intake_accepted", { send_to: googleAnalyticsId });
    }
  } finally {
    if (consent.marketing && id && label) {
      target.gtag?.("event", "conversion", { send_to: `${id}/${label}` });
    }
  }
}

export function trackContactLinkClick(target: GoogleTagWindow, href: string) {
  let eventName: "call_click" | "text_click" | "whatsapp_click";
  if (href.startsWith("tel:")) eventName = "call_click";
  else if (href.startsWith("sms:")) eventName = "text_click";
  else if (href.startsWith("https://wa.me/")) eventName = "whatsapp_click";
  else return;

  target.gtag?.("event", eventName, { send_to: googleAnalyticsId });
}
