<script setup lang="ts">
import { buildAttorneyNode, buildWebsiteNode } from "~~/lib/seo/schema";

import {
  googleAnalyticsId,
  initializeGoogleTag,
  trackContactLinkClick,
} from "~/utils/google-tag";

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
const { setForwardingPhone } = useWebsitePhone();

function handleContactClick(event: MouseEvent) {
  if (route.path.startsWith("/start/") || !(event.target instanceof Element)) {
    return;
  }

  const href = event.target.closest("a[href]")?.getAttribute("href");
  if (href) trackContactLinkClick(window, href);
}

onMounted(() => {
  initializeGoogleTag(window, googleAdsConversionId, googleAdsConversionLabel, {
    id: googleAdsPhoneConversionId,
    label: googleAdsPhoneConversionLabel,
    number: site.value.contact.phoneDisplay,
    onNumber: setForwardingPhone,
  });
  document.addEventListener("click", handleContactClick);

  const startAnalytics = () => {
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${googleAnalyticsId}`;
    document.head.append(script);
  };

  if (typeof window.requestIdleCallback === "function") {
    window.requestIdleCallback(startAnalytics, { timeout: 5000 });
  } else {
    window.setTimeout(startAnalytics, 1000);
  }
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
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>
