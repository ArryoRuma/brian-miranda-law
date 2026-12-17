<script setup lang="ts">
import "@c15t/translations/es";
import "@c15t/translations/pt";
import { buildAttorneyNode, buildWebsiteNode } from "~~/lib/seo/schema";

import { trackContactLinkClick, updateGoogleTag } from "~/utils/google-tag";

const siteCopy = useSiteCopy();
const site = computed(() => siteCopy.value.site);

useSchemaOrg([
  buildWebsiteNode(siteCopy.value),
  buildAttorneyNode(siteCopy.value),
]);

const {
  googleAdsConversionId,
  googleAdsConversionLabel,
  googleAdsPhoneConversionId,
  googleAdsPhoneConversionLabel,
} = useRuntimeConfig().public;
const route = useRoute();
const { locale } = useSiteLocale();
const consent = useConsent();
const { setForwardingPhone } = useWebsitePhone();

function handleContactClick(event: MouseEvent) {
  if (
    !consent.value.measurement ||
    route.path.startsWith("/start/") ||
    !(event.target instanceof Element)
  ) {
    return;
  }

  const href = event.target.closest("a[href]")?.getAttribute("href");
  if (href) trackContactLinkClick(window, href);
}

onMounted(() => {
  document.addEventListener("click", handleContactClick);
  watch(
    [() => consent.value.measurement, () => consent.value.marketing],
    (
      [measurement, marketing],
      [hadMeasurement = false, hadMarketing = false]
    ) => {
      if (hadMarketing && !marketing) setForwardingPhone("", "");

      const tagId = updateGoogleTag(
        window,
        { measurement, marketing },
        { measurement: hadMeasurement, marketing: hadMarketing },
        {
          conversionId: googleAdsConversionId,
          conversionLabel: googleAdsConversionLabel,
          phoneConversion: {
            id: googleAdsPhoneConversionId,
            label: googleAdsPhoneConversionLabel,
            number: site.value.contact.phoneDisplay,
            onNumber(formattedNumber, mobileNumber) {
              if (consent.value.marketing) {
                setForwardingPhone(formattedNumber, mobileNumber);
              }
            },
          },
        }
      );
      if (!tagId) return;

      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(tagId)}`;
      document.head.append(script);
    },
    { immediate: true }
  );
});

onBeforeUnmount(() => {
  document.removeEventListener("click", handleContactClick);
});

useHead(() => ({
  titleTemplate: title =>
    title ? `${title} | ${site.value.titleSuffix}` : site.value.defaultTitle,
}));

useSeoMeta({
  ogSiteName: site.value.name,
  ogType: "website",
  twitterCard: "summary_large_image",
});
</script>

<template>
  <UApp :toaster="null">
    <ClientOnly>
      <ConsentRoot :language="locale" />
    </ClientOnly>
    <ConsentAnalytics />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>
