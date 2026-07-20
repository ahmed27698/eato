<script lang="ts">
  import HeroSection from '$lib/components/sections/HeroSection.svelte';
  import ReviewsSection from '$lib/components/sections/ReviewsSection.svelte';
  import { i18n } from '$lib/i18n/index';
  const { t } = i18n;

  let openIdx = $state<number | null>(0);
  let search = $state('');

  let filtered = $derived(
    $t.faq.questions.filter(q =>
      !search || q.q.toLowerCase().includes(search.toLowerCase()) || q.a.toLowerCase().includes(search.toLowerCase())
    )
  );
</script>

<svelte:head><title>FAQ – Eato</title></svelte:head>

<HeroSection title={$t.faq.title} subtitle={$t.faq.sub} image="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900&q=80" />

<section class="py-20 bg-(--bg)">
  <div class="max-w-7xl mx-auto px-6">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
      <!-- Left: FAQ list -->
      <div>
        <h2 class="text-2xl font-bold text-(--fg) mb-2">{$t.faq.title}</h2>
        <p class="text-gray-500 text-sm mb-6">{$t.faq.sub}</p>
        <div class="space-y-3">
          {#each filtered as item, i}
            <div class="rounded-xl overflow-hidden">
              <button onclick={() => openIdx = openIdx === i ? null : i}
                class="w-full flex items-center justify-between px-5 py-4 text-left transition-colors
                       {openIdx === i ? 'bg-[#E63329] text-white' : 'bg-(--bg-card) text-(--fg) hover:bg-gray-100 dark:hover:bg-gray-800'}">
                <span class="font-medium text-sm">{item.q}</span>
                <span class="shrink-0 ml-3 w-6 h-6 rounded-full border flex items-center justify-center
                             {openIdx === i ? 'border-white/50 bg-white/10' : 'border-gray-300 dark:border-gray-600'}">
                  <svg class="w-3 h-3 transition-transform {openIdx === i ? 'rotate-180' : ''}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="{openIdx === i ? 'M5 15l7-7 7 7' : 'M19 9l-7 7-7-7'}"/>
                  </svg>
                </span>
              </button>
              {#if openIdx === i}
                <div class="px-5 py-4 bg-[#E63329] border-t border-white/10 animate-fade-in">
                  <p class="text-white/90 text-sm leading-relaxed">{item.a}</p>
                </div>
              {/if}
            </div>
          {/each}
          {#if filtered.length === 0}
            <p class="text-center text-gray-400 py-10">No results found for "{search}"</p>
          {/if}
        </div>
      </div>

      <!-- Right: search + image -->
      <div class="space-y-6">
        <div>
          <p class="text-gray-500 text-sm mb-3">{$t.faq.sub}</p>
          <div class="relative">
            <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
            <input bind:value={search} placeholder={$t.faq.searchPlaceholder}
              class="w-full pl-10 pr-4 py-3 rounded-xl border border-(--border) bg-(--bg-card) text-(--fg) text-sm outline-none focus:border-[#E63329] transition-colors"/>
          </div>
        </div>
        <div class="rounded-2xl overflow-hidden aspect-4/3 bg-gray-200 flex items-center justify-center">
          <svg class="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
        </div>
      </div>
    </div>
  </div>
</section>

<ReviewsSection />
