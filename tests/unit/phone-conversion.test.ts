import { describe, expect, it, vi } from "vitest";
import {
  googleAnalyticsId,
  initializeGoogleTag,
  trackContactLinkClick,
  trackInquiryConversion,
} from "../../app/utils/google-tag";
import { resolveForwardingPhone } from "../../app/utils/forwarding-phone";

describe("website phone conversion", () => {
  const phone = {
    id: "AW-123",
    label: "phone-label",
    number: "908-424-1011",
    onNumber: vi.fn(),
  };

  it("configures the phone destination independently of native inquiry tracking", () => {
    const target = { gtag: vi.fn() };
    initializeGoogleTag(target, "", "", phone);
    expect(target.gtag.mock.calls.slice(1)).toEqual([
      ["config", googleAnalyticsId],
      ["config", phone.id],
      [
        "config",
        `${phone.id}/${phone.label}`,
        {
          phone_conversion_number: phone.number,
          phone_conversion_callback: phone.onNumber,
        },
      ],
    ]);

    target.gtag.mockClear();
    trackInquiryConversion(target, "", "");
    expect(target.gtag.mock.calls).toEqual([
      ["event", "intake_accepted", { send_to: googleAnalyticsId }],
    ]);
  });

  it("configures a shared Ads account only once", () => {
    const target = { gtag: vi.fn() };
    initializeGoogleTag(target, phone.id, "inquiry-label", phone);
    expect(
      target.gtag.mock.calls.filter(
        ([op, id]) => op === "config" && id === phone.id
      )
    ).toHaveLength(1);
    trackInquiryConversion(target, phone.id, "inquiry-label");
    expect(target.gtag).toHaveBeenLastCalledWith("event", "conversion", {
      send_to: `${phone.id}/inquiry-label`,
    });
  });

  it("keeps the phone, text and WhatsApp click events distinct", () => {
    const target = { gtag: vi.fn() };
    trackContactLinkClick(target, "tel:+12015550123");
    trackContactLinkClick(target, "sms:+19084241011");
    trackContactLinkClick(target, "https://wa.me/19084241011");
    expect(target.gtag.mock.calls.map(([, event]) => event)).toEqual([
      "call_click",
      "text_click",
      "whatsapp_click",
    ]);
  });

  it("keeps the display and dialable forwarding number consistent", () => {
    expect(resolveForwardingPhone("201-555-0123", "+12015550123")).toEqual({
      display: "201-555-0123",
      href: "tel:+12015550123",
    });
    expect(resolveForwardingPhone("(201) 555-0123", "2015550123")).toEqual({
      display: "(201) 555-0123",
      href: "tel:+12015550123",
    });
    expect(resolveForwardingPhone("201-555-0123", "+12015550124")).toBeNull();
    expect(resolveForwardingPhone("", "")).toBeNull();
    expect(
      resolveForwardingPhone("201-555-0123", "javascript:2015550123")
    ).toBeNull();
  });
});
