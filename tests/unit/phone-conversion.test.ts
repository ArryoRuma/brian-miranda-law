import { describe, expect, it, vi } from "vitest";
import {
  googleAnalyticsId,
  trackContactLinkClick,
  trackInquiryConversion,
  updateGoogleTag,
} from "../../app/utils/google-tag";
import { resolveForwardingPhone } from "../../app/utils/forwarding-phone";

describe("website phone conversion", () => {
  const denied = { measurement: false, marketing: false };
  const allowed = { measurement: true, marketing: true };
  const phone = {
    id: "AW-123",
    label: "phone-label",
    number: "908-424-1011",
    onNumber: vi.fn(),
  };

  it("configures the phone destination independently of native inquiry tracking", () => {
    const target = { gtag: vi.fn() };
    updateGoogleTag(target, allowed, denied, {
      conversionId: "",
      conversionLabel: "",
      phoneConversion: phone,
    });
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
    trackInquiryConversion(target, allowed, "", "");
    expect(target.gtag.mock.calls).toEqual([
      ["event", "intake_accepted", { send_to: googleAnalyticsId }],
    ]);
  });

  it("configures a shared Ads account only once", () => {
    const target = { gtag: vi.fn() };
    updateGoogleTag(target, allowed, denied, {
      conversionId: phone.id,
      conversionLabel: "inquiry-label",
      phoneConversion: phone,
    });
    expect(
      target.gtag.mock.calls.filter(
        ([op, id]) => op === "config" && id === phone.id
      )
    ).toHaveLength(1);
    trackInquiryConversion(target, allowed, phone.id, "inquiry-label");
    expect(target.gtag).toHaveBeenLastCalledWith("event", "conversion", {
      send_to: `${phone.id}/inquiry-label`,
    });
  });

  it("waits for consent and configures each newly allowed destination once", () => {
    const target = { dataLayer: [] as IArguments[] };
    const settings = {
      conversionId: phone.id,
      conversionLabel: "inquiry-label",
      phoneConversion: phone,
    };
    const marketingOnly = { measurement: false, marketing: true };
    const commands = () => target.dataLayer.map(command => Array.from(command));

    expect(updateGoogleTag(target, denied, denied, settings)).toBeUndefined();
    expect(commands()).toEqual([]);
    expect(updateGoogleTag(target, marketingOnly, denied, settings)).toBe(
      phone.id
    );
    expect(commands()[0]).toEqual([
      "consent",
      "default",
      {
        analytics_storage: "denied",
        ad_storage: "granted",
        ad_user_data: "granted",
        ad_personalization: "granted",
      },
    ]);
    expect(commands()).not.toContainEqual(["config", googleAnalyticsId]);

    expect(
      updateGoogleTag(target, allowed, marketingOnly, settings)
    ).toBeUndefined();
    expect(commands()).toContainEqual(["config", googleAnalyticsId]);
    expect(commands().filter(([, id]) => id === phone.id)).toHaveLength(1);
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
