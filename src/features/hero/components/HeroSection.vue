<!--
  HeroSection: the top of the home page (#top). Rendered by HomeView (features/home).
  Desktop: intro on the left, the Ask card on the right, vertically centered.
  Mobile (under 768px): only the intro, as in the mobile mockup; the floating AskBar
  takes over the card's job there.
-->
<script setup lang="ts">
import HeroAskCard from './HeroAskCard.vue'
import HeroIntro from './HeroIntro.vue'
</script>

<template>
  <!-- id="top" is where the header logo link goes. -->
  <section id="top" class="hero" aria-labelledby="hero-heading">
    <!-- Decorative grid: hidden from screen readers and never catches clicks. -->
    <div class="hero__grid bg-grid" aria-hidden="true" />

    <div class="hero__inner container">
      <HeroIntro class="hero__intro" />
      <!-- Wrapper owns show/hide, so it never fights the card's own display: grid. -->
      <div class="hero__card">
        <HeroAskCard />
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  isolation: isolate; /* keeps the grid's z-index: -1 inside the hero, behind its content */
  overflow-x: clip; /* the card's glow must never cause sideways scrolling */
}

.hero__grid {
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
}

.hero__inner {
  display: grid;
  align-items: center;
  gap: var(--space-12);
  padding-block: var(--section-padding-top);
}

/* Mobile: the card is hidden, like the mockup. The AskBar at the bottom opens the chat instead. */
.hero__card {
  display: none;
}

/* Optional fade-in on load. Only runs when the person hasn't asked their OS for less motion. */
@media (prefers-reduced-motion: no-preference) {
  .hero__intro,
  .hero__card {
    animation: hero-rise 600ms var(--ease-standard) both;
  }

  .hero__card {
    animation-delay: 120ms; /* the card follows the intro, so the eye reads left first */
  }
}

@keyframes hero-rise {
  from {
    opacity: 0;
    transform: translateY(var(--space-2));
  }
}

/* 768px = MOBILE_BREAKPOINT_PX in shared/config/site.ts */
@media (width >= 768px) {
  .hero__inner {
    /* Intro a little wider than the card, as in the mockup. minmax(0, …) lets columns shrink. */
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
  }

  .hero__card {
    display: block;
  }
}
</style>
