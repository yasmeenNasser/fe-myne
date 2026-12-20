<!--
  HeroIntro: left column of the hero: status pill, the page's only <h1>, intro text, two buttons.
  Rendered by HeroSection. All text comes from heroContent.ts.
-->
<script setup lang="ts">
import { useRoute } from 'vue-router'
import { BaseButton } from '@/shared/components'
import { scrollToSection } from '@/shared/utils/scroll'
import { HERO_CONTENT } from '../heroContent'

const { pill, headline, intro, primaryLink, secondaryLink } = HERO_CONTENT
const route = useRoute()

// Same trick as the header nav: the router ignores a link to the URL you're already on,
// so a second click on "See my work" while the URL is /#work would do nothing.
// In that case we scroll ourselves. The header offset comes from scroll-margin-top in base.css.
function scrollIfSameHash(hash: string): void {
  if (route.hash === hash) scrollToSection(hash)
}
</script>

<template>
  <div class="hero-intro">
    <p class="hero-intro__pill">
      <span class="hero-intro__dot" aria-hidden="true" />
      {{ pill }}
    </p>

    <h1 id="hero-heading" class="hero-intro__heading">
      <span class="hero-intro__line">{{ headline.greeting }}</span>
      {{ ' ' }}
      <span class="hero-intro__line">{{ headline.lead }}</span>
      {{ ' ' }}
      <span class="hero-intro__highlight text-aurora">{{ headline.highlight }}</span>
    </h1>

    <p class="hero-intro__text">{{ intro }}</p>

    <div class="hero-intro__actions">
      <BaseButton
        variant="primary"
        :to="{ path: '/', hash: primaryLink.hash }"
        class="hero-intro__button"
        @click="scrollIfSameHash(primaryLink.hash)"
      >
        {{ primaryLink.label }}
      </BaseButton>
      <BaseButton
        variant="secondary"
        :to="{ path: '/', hash: secondaryLink.hash }"
        class="hero-intro__button"
        @click="scrollIfSameHash(secondaryLink.hash)"
      >
        {{ secondaryLink.label }}
      </BaseButton>
    </div>
  </div>
</template>

<style scoped>
.hero-intro {
  display: grid;
  justify-items: start;
  gap: var(--space-6);

  /*
   * Makes this column a "size container": cqi units below mean "% of this column's width",
   * not of the whole screen. So the headline fits whether the column is a phone screen
   * or half of a tablet.
   */
  container-type: inline-size;
}

.hero-intro__pill {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding-block: var(--space-1);
  padding-inline: var(--space-3);
  border: var(--line-thin) solid var(--color-border);
  border-radius: var(--radius-full);
  color: var(--color-text-secondary);
  font-family: var(--font-mono);
  font-size: var(--text-micro);
  line-height: var(--leading-label);
}

.hero-intro__dot {
  flex-shrink: 0;
  inline-size: var(--space-2);
  block-size: var(--space-2);
  border-radius: var(--radius-full);
  background-color: var(--color-status);
}

.hero-intro__heading {
  /*
   * Fluid size: 36px minimum, 68px (the --text-display max) on wide screens, and in between
   * ~10.5% of the column width, so "interfaces to think." always fits on one line.
   */
  font-size: clamp(2.25rem, 10.5cqi, var(--text-display));
  overflow-wrap: break-word; /* last-resort safety: never push the page sideways */
}

.hero-intro__text {
  max-inline-size: 520px; /* about 65 characters per line: comfortable reading length */
  color: var(--color-text-muted);
  font-size: var(--text-body-lg);
  line-height: var(--leading-body);
}

.hero-intro__actions {
  display: flex;
  flex-wrap: wrap; /* very narrow screens: the second button drops below the first */
  gap: var(--space-3);
  inline-size: 100%;
}

/* Mobile: two equal, wide buttons, as in the mobile mockup. */
.hero-intro__button {
  flex: 1 1 0;
  min-block-size: var(--space-12);
}

/* 768px = MOBILE_BREAKPOINT_PX in shared/config/site.ts */
@media (width >= 768px) {
  /* Desktop: each headline part starts on its own line, as in the desktop mockup. */
  .hero-intro__line {
    display: block;
  }

  .hero-intro__button {
    flex: 0 0 auto;
    min-block-size: var(--hit-target-min);
  }
}
</style>
