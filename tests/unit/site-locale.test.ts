import { afterEach, describe, expect, it, vi } from "vitest";
import { computed, ref } from "vue";
import { useSiteLocale } from "../../app/composables/use-site-locale";
import { locales, type Locale } from "../../lib/content/localization";

function setupLocale(source: Locale, translatedPath: string | undefined) {
  const localePath = vi.fn((path: string, target: Locale) =>
    target === "en" ? path : `/${target}${path === "/" ? "" : path}`
  );
  const switchLocalePath = vi.fn((target: Locale) =>
    translatedPath === undefined
      ? undefined
      : localePath(translatedPath, target)
  );
  vi.stubGlobal("computed", computed);
  vi.stubGlobal("useI18n", () => ({ locale: ref(source) }));
  vi.stubGlobal("useLocalePath", () => localePath);
  vi.stubGlobal("useSwitchLocalePath", () => switchLocalePath);
  return { result: useSiteLocale(), switchLocalePath, localePath };
}

afterEach(() => vi.unstubAllGlobals());

describe("site locale switching", () => {
  it.each(locales)(
    "preserves equivalent homepage and inner-page destinations from %s",
    source => {
      for (const path of ["/", "/estate-planning/wills"]) {
        const { result, switchLocalePath } = setupLocale(source, path);
        for (const target of locales) {
          const expected =
            target === "en" ? path : `/${target}${path === "/" ? "" : path}`;
          expect(result.switchLocalePath(target)).toBe(expected);
          expect(switchLocalePath).toHaveBeenCalledWith(target);
        }
      }
    }
  );

  it.each(locales)(
    "falls back to the target homepage when a translation is missing from %s",
    source => {
      const { result, switchLocalePath } = setupLocale(source, undefined);
      expect(locales.map(target => result.switchLocalePath(target))).toEqual([
        "/",
        "/es",
        "/pt",
      ]);
      expect(switchLocalePath.mock.calls.map(([target]) => target)).toEqual(
        locales
      );
    }
  );

  it("keeps language links and the current locale in route-code form", () => {
    const { result } = setupLocale("pt", "/estate-planning/wills");
    expect(result.locale.value).toBe("pt");
    expect(
      result.languageLinks.value.map(({ code, href }) => ({ code, href }))
    ).toEqual([
      { code: "en", href: "/estate-planning/wills" },
      { code: "es", href: "/es/estate-planning/wills" },
      { code: "pt", href: "/pt/estate-planning/wills" },
    ]);
  });
});
