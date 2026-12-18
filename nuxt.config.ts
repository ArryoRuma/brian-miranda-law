import { existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { local, manifest } from "c15t/vue";
import { defineNuxtModule } from "nuxt/kit";
import type { ModuleOptions as SchemaOrgOptions } from "nuxt-schema-org";
import { localeDefinitions } from "./lib/content/localization";
import { loadRepositoryContent } from "./lib/content/load-repository";
import { getSitePageRoutes } from "./lib/content/page-routes";
import { buildLlmsTxt } from "./lib/seo/llms";
import { buildLegalServiceIdentity } from "./lib/seo/schema";

const rootDirectory = fileURLToPath(new URL(".", import.meta.url));
const siteUrl = "https://bmirandalaw.com";
const repository = loadRepositoryContent(rootDirectory);
const pageRoutes = getSitePageRoutes(repository);
const curatedLlmsTxt = buildLlmsTxt(repository.siteCopy, repository.blogPosts);
const consentBackendUrl =
  process.env.NUXT_PUBLIC_C15T_BACKEND_URL ||
  process.env.NUXT_PUBLIC_INTH_PROJECT_URL;

const curatedLlmsTxtModule = defineNuxtModule({
  meta: { name: "curated-llms-txt" },
  setup(_options, nuxt) {
    nuxt.hook("modules:done", () => {
      nuxt.hook("nitro:init", nitro => {
        nitro.hooks.hook("prerender:done", () => {
          writeFileSync(
            join(nitro.options.output.publicDir, "llms.txt"),
            curatedLlmsTxt,
            "utf8"
          );
        });
      });
    });
  },
});

// Nuxt UI auto-registers prose with Content present, even with prose: false.
// Keep the existing article renderers; this integration only needs LocaleSelect.
const preserveContentRenderersModule = defineNuxtModule({
  meta: { name: "preserve-content-renderers" },
  setup(_options, nuxt) {
    nuxt.hook("modules:done", () => {
      nuxt.hook("components:dirs", directories => {
        for (let index = directories.length - 1; index >= 0; index--) {
          const directory = directories[index]!;
          const path =
            typeof directory === "string" ? directory : directory.path;
          if (
            /@nuxt(?:\/ui|\+ui@).*\/runtime\/components\/(?:prose|content)$/.test(
              path
            )
          ) {
            directories.splice(index, 1);
          }
        }
      });
    });
  },
});

export default defineNuxtConfig({
  compatibilityDate: "2026-08-01",
  devtools: { enabled: false },
  runtimeConfig: {
    pageRoutes,
    missingPageCopy: {
      en: repository.siteCopyByLocale.en.error404,
      es: repository.siteCopyByLocale.es.error404,
      pt: repository.siteCopyByLocale.pt.error404,
    },
    public: {
      siteUrl,
      googleAdsConversionId: "",
      googleAdsConversionLabel: "",
      googleAdsPhoneConversionId: "AW-18591818258",
      googleAdsPhoneConversionLabel: "nxFOCNrZ384dEJLEoqFF",
    },
  },
  content: {
    experimental: { sqliteConnector: "native" },
  },
  css: ["~/assets/css/main.css"],
  modules: [
    "@nuxt/ui",
    "@nuxt/image",
    "@nuxt/eslint",
    "@nuxtjs/i18n",
    "@nuxtjs/robots",
    "@nuxtjs/sitemap",
    "@nuxt/content",
    "nuxt-schema-org",
    "@nuxt/devtools",
    "nuxt-seo-utils",
    "@nuxt/hints",
    "nuxt-og-image",
    "nuxt-link-checker",
    "nuxt-skew-protection",
    "nuxt-ai-ready",
    "c15t/vue",
    curatedLlmsTxtModule,
    preserveContentRenderersModule,
  ],
  c15t: {
    mode: consentBackendUrl
      ? manifest()
      : local({
          policyRules: [
            {
              id: "site-opt-in",
              match: { isDefault: true, fallback: true },
              model: "opt-in",
              prompt: "choice",
              categories: ["measurement", "marketing"],
              scopeMode: "strict",
              actions: ["accept", "reject", "customize"],
              privacySignals: {
                gpc: { denyCategories: ["measurement", "marketing"] },
              },
            },
          ],
        }),
    reportSessions: false,
    clearOnRevocation: {
      measurement: { cookies: ["_ga", "_ga_*"] },
      marketing: { cookies: ["_gcl_*", "gwcc"] },
    },
    colorScheme: "light",
    hideBranding: true,
    components: {
      banner: {
        title: { class: "site-consent-banner-title" },
      },
    },
    tokens: {
      "c15t-surface": "var(--color-surface-light)",
      "c15t-surface-hover": "var(--color-surface-warm)",
      "c15t-border": "var(--color-border-default)",
      "c15t-text": "var(--color-text-dark)",
      "c15t-text-muted": "var(--color-text-muted)",
      "c15t-primary": "var(--color-brand-accent)",
      "c15t-primary-hover": "var(--color-brand-accent-dark)",
      "c15t-text-on-primary": "var(--color-text-on-dark)",
      "c15t-font-family": '"Manrope", sans-serif',
      "c15t-radius-sm": "0",
      "c15t-radius-md": "0",
      "c15t-radius-lg": "0",
    },
  },
  ui: {
    fonts: false,
    colorMode: false,
    prose: false,
  },
  site: {
    url: siteUrl,
    name: "The Law Offices of Brian M. Miranda, Esq.",
    defaultLocale: "en",
    trailingSlash: false,
  },
  i18n: {
    baseUrl: siteUrl,
    defaultLocale: "en",
    strategy: "prefix_except_default",
    detectBrowserLanguage: false,
    customRoutes: "meta",
    locales: localeDefinitions,
  },
  app: {
    baseURL: "/",
    head: {
      meta: [
        { name: "theme-color", content: "#2c2c2c" },
        {
          name: "format-detection",
          content: "telephone=no, address=no, email=no",
        },
      ],
      link: [
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        {
          rel: "preconnect",
          href: "https://fonts.gstatic.com",
          crossorigin: "anonymous",
        },
        {
          rel: "preload",
          as: "style",
          href: "https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Manrope:wght@400;500;600;700&display=swap",
        },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Manrope:wght@400;500;600;700&display=swap",
          media: "print",
          onload: "this.media='all'",
        },
        {
          rel: "icon",
          type: "image/png",
          sizes: "192x192",
          href: "/android-chrome-192x192.png",
        },
        {
          rel: "icon",
          type: "image/x-icon",
          href: "/favicon.ico",
        },
        {
          rel: "apple-touch-icon",
          sizes: "180x180",
          href: "/apple-touch-icon.png",
        },
        {
          rel: "manifest",
          href: "/site.webmanifest",
        },
      ],
      noscript: [
        {
          innerHTML:
            '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Manrope:wght@400;500;600;700&display=swap">',
        },
      ],
    },
  },
  image: {
    format: ["avif", "webp"],
    quality: 82,
    screens: {
      xs: 320,
      sm: 390,
      md: 768,
      lg: 1024,
      xl: 1440,
      xxl: 1920,
    },
  },
  robots: {
    robotsTxt: true,
    disallow: ["/start/"],
    groups: [
      {
        userAgent: "*",
        contentSignal: {
          search: "yes",
          "ai-input": "yes",
          "ai-train": "yes",
        },
      },
    ],
  },
  sitemap: {
    sources: ["/api/__sitemap__/urls"],
    excludeAppSources: true,
    zeroRuntime: true,
  },
  linkChecker: {
    excludeLinks: [/^sms:/],
  },
  aiReady: {
    llmsTxt: { markdownLinks: true },
  },
  schemaOrg: {
    identity: buildLegalServiceIdentity(
      repository.siteCopy
    ) as unknown as Exclude<SchemaOrgOptions["identity"], string | undefined>,
  },
  routeRules: {
    "/start/**": { prerender: true, robots: true, sitemap: false },
    "/api/**": { robots: false, sitemap: false },
    "/post/out-of-work-and-don-t-know-what-to-do": {
      redirect: {
        to: "/blog/out-of-work-and-don-t-know-what-to-do",
        statusCode: 301,
      },
    },
    "/post/are-your-bills-getting-out-of-hand": {
      redirect: {
        to: "/blog/are-your-bills-getting-out-of-hand",
        statusCode: 301,
      },
    },
    "/post/time-for-a-restart": {
      redirect: { to: "/blog/time-for-a-restart", statusCode: 301 },
    },
    "/post/what-is-the-paycheck-protection-program": {
      redirect: {
        to: "/blog/what-is-the-paycheck-protection-program",
        statusCode: 301,
      },
    },
    "/post/not-being-able-to-pay-your-mortgage-keeping-you-up-at-night": {
      redirect: {
        to: "/blog/not-being-able-to-pay-your-mortgage-keeping-you-up-at-night",
        statusCode: 301,
      },
    },
    "/post/have-you-ever-thought-of-a-tomorrow-without-you": {
      redirect: {
        to: "/blog/have-you-ever-thought-of-a-tomorrow-without-you",
        statusCode: 301,
      },
    },
    "/post/have-you-been-a-victim-and-have-no-immigration-status": {
      redirect: {
        to: "/blog/have-you-been-a-victim-and-have-no-immigration-status",
        statusCode: 301,
      },
    },
    "/post/unemployed-and-thinking-of-starting-your-own-business": {
      redirect: {
        to: "/blog/unemployed-and-thinking-of-starting-your-own-business",
        statusCode: 301,
      },
    },
    "/post/facing-eviction-know-your-rights": {
      redirect: {
        to: "/blog/facing-eviction-know-your-rights",
        statusCode: 301,
      },
    },
  },
  nitro: {
    compressPublicAssets: true,
    vercel: { functions: { runtime: "nodejs24.x" } },
    prerender: {
      crawlLinks: true,
      failOnError: true,
      ignore: [/^\/_vercel\/image/],
      routes: [
        ...pageRoutes,
        "/robots.txt",
        "/agents.json",
        "/api/__sitemap__/urls",
      ],
    },
  },
  vite: {
    optimizeDeps: {
      exclude: [
        "@nuxtjs/mdc > remark-gfm",
        "@nuxtjs/mdc > remark-emoji",
        "@nuxtjs/mdc > remark-mdc",
        "@nuxtjs/mdc > remark-rehype",
        "@nuxtjs/mdc > rehype-raw",
        "@nuxtjs/mdc > parse5",
        "@nuxtjs/mdc > unist-util-visit",
        "@nuxtjs/mdc > unified",
        "@nuxtjs/mdc > debug",
        "@nuxtjs/mdc > extend",
      ],
    },
  },
  typescript: {
    strict: true,
    typeCheck: false,
  },
  hooks: {
    "ai-ready:page:markdown": context => {
      if (context.route.startsWith("/start/")) context.markdown = "";
    },
    "content:file:afterParse": context => {
      const inspectAssets = (value: unknown, trail: string[] = []) => {
        if (Array.isArray(value)) {
          value.forEach((item, index) =>
            inspectAssets(item, [...trail, String(index)])
          );
          return;
        }
        if (!value || typeof value !== "object") return;
        for (const [key, item] of Object.entries(value)) {
          const itemPath = [...trail, key];
          if (
            typeof item === "string" &&
            ["image", "heroImage", "logo"].includes(key) &&
            item.startsWith("/") &&
            !existsSync(join(rootDirectory, "public", item.slice(1)))
          ) {
            throw new Error(
              `Referenced public asset does not exist at ${itemPath.join(".")}: ${item}`
            );
          }
          inspectAssets(item, itemPath);
        }
      };
      inspectAssets(context.content);
    },
  },
});
