<script setup lang="ts">
import { Analytics } from "@vercel/analytics/nuxt/runtime";

const consent = useConsent();
</script>

<template>
  <Analytics v-if="consent.measurement" />
</template>
