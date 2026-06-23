<script lang="ts">
  import { i18n } from '$lib/i18n/index';
  const { t } = i18n;

  interface Props {
    title?: string;
    subtitle?: string;
    showBadges?: boolean;
  }
  let { title, subtitle, showBadges = true }: Props = $props();
</script>

<section class="relative min-h-140 flex items-center overflow-hidden bg-linear-to-br from-primary via-[#c5261d] to-[#a01f17]">
  <div class="absolute top-0 right-0 w-96 h-96 rounded-full bg-white/5 -translate-y-1/2 translate-x-1/3"></div>
  <div class="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-white/5 translate-y-1/2 -translate-x-1/4"></div>

  <div class="relative z-10 max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
    <!-- Left -->
    <div class="text-white">
      {#if showBadges}
        <div class="inline-flex items-center gap-2 bg-white rounded-xl px-4 py-2 mb-6 shadow-lg">
          <div class="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <svg class="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          </div>
          <div>
            <p class="text-primary font-bold text-xs">{$t.hero.badge}</p>
            <p class="text-gray-500 text-[10px]">{$t.hero.badgeSub}</p>
          </div>
        </div>
      {/if}

      <h1 class="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6 animate-fade-in-up">
        {title || $t.home.tagline}
      </h1>
      <p class="text-white/80 text-lg mb-8 leading-relaxed animate-fade-in-up" style="animation-delay:0.1s">
        {subtitle || $t.home.heroSub}
      </p>
      <div class="flex flex-wrap gap-4 animate-fade-in-up" style="animation-delay:0.2s">
        <a href="/menu" class="px-6 py-3 bg-primary hover:bg-[#c5261d] text-white font-semibold rounded-xl transition-all hover:scale-105 shadow-lg">{$t.hero.viewMenu}</a>
        <a href="/about" class="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl border border-white/20 transition-all hover:scale-105 backdrop-blur-sm">{$t.hero.exploreMore}</a>
      </div>
    </div>

    <div class="relative">
      <div class="w-full aspect-4/3 rounded-2xl bg-gray-200 shadow-2xl overflow-hidden">
        <div class="w-full h-full flex items-center justify-center bg-linear-to-br from-gray-100 to-gray-200">
          <svg class="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
          </svg>
        </div>
      </div>

      <div class="absolute -bottom-4 right-6 bg-white rounded-2xl px-5 py-3 shadow-xl flex items-center gap-2">
        <div class="flex">
          {#each [1,2,3] as _}
            <svg class="w-5 h-5 text-secondary" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          {/each}
        </div>
        <span class="text-sm font-semibold text-gray-800">{$t.hero.michelin}</span>
      </div>
    </div>
  </div>
</section>
