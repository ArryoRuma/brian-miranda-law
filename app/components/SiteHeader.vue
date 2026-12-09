<script setup lang="ts">
import { Check, ChevronDown, Menu, Phone, X } from "@lucide/vue";
import { en, es, pt_br } from "@nuxt/ui/locale";
import { getPhoneHref } from "~/data/routes";

const route = useRoute();
const { homePath, locale, localizePath, switchLocalePath } = useSiteLocale();
const pickerLocales = [en, es, { ...pt_br, name: "Português" }];
const pickerLocale = computed(() =>
  locale.value === "pt" ? pt_br.code : locale.value
);

function switchLanguage(code: string) {
  const target = code === pt_br.code ? "pt" : code;
  if (target !== "en" && target !== "es" && target !== "pt") return;
  return navigateTo(switchLocalePath(target));
}
const siteCopy = useSiteCopy();
const navigation = computed(() =>
  siteCopy.value.site.navigation.primary.filter(item => item.id !== "resources")
);
const copy = computed(() => siteCopy.value.site.header);
const contact = computed(() => siteCopy.value.site.contact);
const topBarCopy = computed(
  () =>
    ({
      en: {
        call: "Call Brian to discuss your plans",
        languages: "We speak",
      },
      es: {
        call: "Llame a Brian para hablar de sus planes",
        languages: "Hablamos",
      },
      pt: {
        call: "Ligue para Brian para falar sobre seus planos",
        languages: "Falamos",
      },
    })[locale.value]
);
const menuOpen = ref(false);
const estateMenuOpen = ref(false);
const menuButton = ref<HTMLButtonElement>();
const header = ref<HTMLElement>();

const estateItem = computed(() => {
  const item = navigation.value.find(item => item.id === "estate-planning");
  if (!item) throw createError("Estate-planning navigation is missing");
  return item;
});
const secondaryNavigation = computed(() =>
  navigation.value.filter(item => item.id !== "estate-planning")
);

function closeMobileMenu(restoreFocus = false) {
  menuOpen.value = false;
  estateMenuOpen.value = false;

  if (restoreFocus) {
    requestAnimationFrame(() => menuButton.value?.focus());
  }
}

function handleEscape(event: KeyboardEvent) {
  if (event.key !== "Escape") return;

  if (menuOpen.value) {
    closeMobileMenu(true);
  } else if (estateMenuOpen.value) {
    estateMenuOpen.value = false;
  }
}

function trapMenuFocus(event: KeyboardEvent) {
  if (!menuOpen.value || event.key !== "Tab" || !header.value) return;

  const focusable = Array.from(
    header.value.querySelectorAll<HTMLElement>(
      "a[href], button:not([disabled])"
    )
  ).filter(element => element.getClientRects().length > 0);
  const first = focusable[0];
  const last = focusable.at(-1);

  if (!first || !last) return;
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

watch(
  () => route.fullPath,
  () => closeMobileMenu()
);

watch(menuOpen, isOpen => {
  if (!import.meta.client) return;
  document.body.style.overflow = isOpen ? "hidden" : "";
});

onMounted(() => document.addEventListener("keydown", handleEscape));
onBeforeUnmount(() => {
  document.removeEventListener("keydown", handleEscape);
  document.body.style.overflow = "";
});
</script>

<template>
  <a class="skip-link" href="#main-content">{{ copy.skipLink }}</a>
  <div class="header-top-bar">
    <div class="header-top-contact">
      <a
        :href="getPhoneHref(contact.phoneHref)"
        :aria-label="`${topBarCopy.call}: ${contact.phoneDisplay}`"
      >
        <Phone :size="16" aria-hidden="true" />
        <span class="top-bar-call-label">{{ topBarCopy.call }} · </span>
        <strong>{{ contact.phoneDisplay }}</strong>
      </a>
      <span class="top-bar-divider" aria-hidden="true" />
      <div
        class="top-bar-languages"
        role="group"
        :aria-label="copy.questionnairesAriaLabel"
      >
        <span class="top-bar-languages-label">{{ topBarCopy.languages }}</span>
        <ULocaleSelect
          :model-value="pickerLocale"
          :locales="pickerLocales"
          :aria-label="copy.questionnairesAriaLabel"
          :trailing-icon="ChevronDown"
          :selected-icon="Check"
          :search-input="false"
          variant="none"
          class="header-locale-select"
          :ui="{
            content: 'header-locale-content',
            item: 'header-locale-item',
          }"
          @update:model-value="switchLanguage"
        />
      </div>
    </div>
  </div>
  <div class="desktop-rail" aria-hidden="true">
    <span class="rail-mark">{{ copy.railMark }}</span>
    <span class="rail-line" />
    <span class="rail-label">{{ copy.railLabel }}</span>
  </div>
  <header ref="header" class="site-header" @keydown="trapMenuFocus">
    <NuxtLink
      class="brand-lockup"
      :to="homePath"
      :aria-label="copy.homeAriaLabel"
    >
      <NuxtImg
        class="brand-logo"
        src="/miranda-law-horizontal.png"
        :alt="copy.logoAlt"
        width="400"
        height="100"
        sizes="xs:220px md:260px lg:280px"
        densities="1x 2x"
      />
    </NuxtLink>

    <button
      ref="menuButton"
      class="menu-button"
      type="button"
      :aria-label="menuOpen ? copy.closeMenuAriaLabel : copy.openMenuAriaLabel"
      aria-controls="main-navigation"
      :aria-expanded="menuOpen"
      @click="menuOpen ? closeMobileMenu(true) : (menuOpen = true)"
    >
      <X v-if="menuOpen" :size="24" aria-hidden="true" />
      <Menu v-else :size="24" aria-hidden="true" />
    </button>

    <nav
      id="main-navigation"
      class="main-nav"
      :class="{ 'is-open': menuOpen }"
      :aria-label="copy.navigationAriaLabel"
    >
      <div
        class="nav-item-with-menu"
        @mouseenter="estateMenuOpen = true"
        @mouseleave="estateMenuOpen = false"
        @focusin="estateMenuOpen = true"
        @focusout="
          event => {
            const target = event.currentTarget as HTMLElement;
            if (!target.contains(event.relatedTarget as Node | null))
              estateMenuOpen = false;
          }
        "
      >
        <div class="nav-parent-row">
          <NuxtLink
            :class="{
              'is-active': route.path.startsWith(localizePath(estateItem.href)),
            }"
            :to="localizePath(estateItem.href)"
            :aria-current="
              route.path === localizePath(estateItem.href) ? 'page' : undefined
            "
          >
            {{ estateItem.label }}
          </NuxtLink>
          <button
            class="nav-submenu-toggle"
            type="button"
            :aria-label="copy.estateMenuAriaLabel"
            :aria-expanded="estateMenuOpen"
            aria-controls="estate-planning-submenu"
            @click="estateMenuOpen = !estateMenuOpen"
          >
            <ChevronDown :size="16" aria-hidden="true" />
          </button>
        </div>
        <div
          id="estate-planning-submenu"
          class="nav-submenu"
          :class="{ 'is-open': estateMenuOpen }"
        >
          <NuxtLink
            v-for="item in estateItem.children"
            :key="item.href"
            :to="localizePath(item.href)"
            :aria-current="
              route.path === localizePath(item.href) ? 'page' : undefined
            "
          >
            {{ item.label }}
          </NuxtLink>
        </div>
      </div>

      <NuxtLink
        v-for="item in secondaryNavigation"
        :key="item.href"
        :class="{
          'is-active': route.path === localizePath(item.href),
          'nav-contact-link': item.id === 'contact',
        }"
        :to="localizePath(item.href)"
        :aria-current="
          route.path === localizePath(item.href) ? 'page' : undefined
        "
      >
        {{ item.label }}
      </NuxtLink>
    </nav>

    <button
      v-if="menuOpen"
      class="nav-backdrop"
      type="button"
      :aria-label="copy.backdropAriaLabel"
      tabindex="-1"
      @click="closeMobileMenu(true)"
    />
  </header>
</template>

<style scoped>
.brand-lockup {
  flex-shrink: 0;
}
.brand-logo {
  width: 280px;
  height: auto;
  max-width: 100%;
  aspect-ratio: 4 / 1;
  object-fit: contain;
}
@media (max-width: 1120px) {
  .brand-logo {
    width: 260px;
  }
}
@media (max-width: 480px) {
  .brand-logo {
    width: 220px;
    max-width: calc(100vw - 116px);
  }
}
</style>
