import { describe, expect, it, vi } from "vitest";
import { useIntakeSubmission } from "../../app/composables/use-intake-submission";
import {
  googleAnalyticsId,
  trackInquiryConversion,
  updateGoogleTag,
} from "../../app/utils/google-tag";

const id = "AW-123";
const label = "test-label";
const allowed = { measurement: true, marketing: true };
const denied = { measurement: false, marketing: false };

function setup(conversionId = id, conversionLabel = label, consent = allowed) {
  const target = { dataLayer: [] as IArguments[] };
  updateGoogleTag(target, consent, denied, { conversionId, conversionLabel });
  const request = vi.fn().mockResolvedValue({ token: "mock-token" });
  const submission = useIntakeSubmission(
    request as unknown as typeof $fetch,
    () => trackInquiryConversion(target, consent, conversionId, conversionLabel)
  );
  return {
    ...submission,
    target,
    request,
    commands: () => target.dataLayer.map(command => Array.from(command)),
  };
}

describe("inquiry conversion tracking", () => {
  it("queues one GA4 event and one Ads conversion after acceptance", async () => {
    const { request, submit, status, commands } = setup();
    const receipt = Promise.withResolvers<{ accepted: boolean }>();
    request.mockReturnValueOnce(receipt.promise);

    const pending = submit();
    await submit();
    expect(request).toHaveBeenCalledTimes(1);
    expect(commands().some(([command]) => command === "event")).toBe(false);

    receipt.resolve({ accepted: true });
    await pending;
    expect(status.value).toBe("success");
    expect(commands().slice(2)).toEqual([
      ["config", googleAnalyticsId],
      ["config", id],
      ["event", "intake_accepted", { send_to: googleAnalyticsId }],
      ["event", "conversion", { send_to: `${id}/${label}` }],
    ]);
    expect(
      setup()
        .commands()
        .some(([command]) => command === "event")
    ).toBe(false);
  });

  it("does not track rejected requests or generic success responses", async () => {
    const { request, submit, status, commands } = setup();
    request
      .mockRejectedValueOnce(new Error("Invalid inquiry"))
      .mockResolvedValueOnce({ ok: true });

    await submit();
    expect(status.value).toBe("error");
    await submit();
    expect(status.value).toBe("error");
    expect(commands().some(([command]) => command === "event")).toBe(false);
  });

  it.each([
    ["", label],
    [id, ""],
  ])(
    "keeps GA4 and skips Ads when either setting is missing",
    async (conversionId, conversionLabel) => {
      const { request, submit, status, commands } = setup(
        conversionId,
        conversionLabel
      );
      request.mockResolvedValueOnce({ accepted: true });
      await submit();

      expect(status.value).toBe("success");
      expect(commands().slice(2)).toEqual([
        ["config", googleAnalyticsId],
        ["event", "intake_accepted", { send_to: googleAnalyticsId }],
      ]);
    }
  );

  it.each([
    { measurement: false, marketing: false, events: [] },
    { measurement: true, marketing: false, events: ["intake_accepted"] },
    { measurement: false, marketing: true, events: ["conversion"] },
  ])("keeps accepted inquiries independent of consent %j", async consent => {
    const { request, submit, status, commands } = setup(id, label, consent);
    request.mockResolvedValueOnce({ accepted: true });
    await submit();

    expect(status.value).toBe("success");
    expect(
      commands()
        .filter(([command]) => command === "event")
        .map(([, event]) => event)
    ).toEqual(consent.events);
  });

  it("does not change success if the tag is missing or throws", async () => {
    const target: { gtag?: () => void } = {};
    const request = vi
      .fn()
      .mockImplementation((url: string) =>
        Promise.resolve(
          url === "/api/intake" ? { accepted: true } : { token: "mock-token" }
        )
      );
    const { submit, status } = useIntakeSubmission(
      request as unknown as typeof $fetch,
      () => trackInquiryConversion(target, allowed, id, label)
    );
    await submit();
    expect(status.value).toBe("success");

    target.gtag = vi.fn(() => {
      throw new Error("Blocked tag");
    });
    await submit();
    expect(target.gtag).toHaveBeenCalledTimes(2);
    expect(status.value).toBe("success");
  });
});
