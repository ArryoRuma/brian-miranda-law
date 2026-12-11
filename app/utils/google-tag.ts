export const googleAnalyticsId = "G-1Q7V5SLP5M";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

type GoogleTagWindow = Pick<Window, "dataLayer" | "gtag">;

// Set up the queue immediately; only the external script is deferred.
export function initializeGoogleTag(
  target: GoogleTagWindow,
  conversionId: string,
  conversionLabel: string
) {
  const dataLayer = (target.dataLayer ??= []);
  target.gtag ??= function () {
    // The Google tag queue expects each command as an arguments object.
    // eslint-disable-next-line prefer-rest-params
    dataLayer.push(arguments);
  };
  target.gtag("js", new Date());
  target.gtag("config", googleAnalyticsId);
  if (conversionId.trim() && conversionLabel.trim()) {
    target.gtag("config", conversionId.trim());
  }
}

export function trackInquiryConversion(
  target: GoogleTagWindow,
  conversionId: string,
  conversionLabel: string
) {
  const id = conversionId.trim();
  const label = conversionLabel.trim();
  try {
    target.gtag?.("event", "intake_accepted", { send_to: googleAnalyticsId });
  } finally {
    if (id && label) {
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
