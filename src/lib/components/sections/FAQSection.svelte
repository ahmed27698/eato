<script lang="ts">
  import { i18n } from '$lib/i18n/index';
  const { t } = i18n;

  let open = $state<number | null>(0);
  let search = $state('');

  let filtered = $derived(
    $t.faqShort
      ? $t.faq.questions.filter(q =>
          q.q.toLowerCase().includes(search.toLowerCase()) ||
          q.a.toLowerCase().includes(search.toLowerCase())
        )
      : $t.faq.questions
  );

  interface Props { short?: boolean; }
  let { short = true }: Props = $props();
</script>

<section class="bg-\[\#F5A623\]\/10 py-20">
  <div class="max-w-7xl mx-auto px-6">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
      <div>
        <h2 class="text-2xl sm:text-3xl font-bold text-\[var\(--fg\)\] mb-2">{$t.faqShort.title}</h2>
        <p class="text-gray-500 text-sm mb-8">{$t.faqShort.sub}</p>

        <div class="space-y-3">
          {#each (short ? $t.faq.questions.slice(0, 6) : filtered) as item, i}
            <div class="rounded-xl overflow-hidden">
              <button
                onclick={() => open = open === i ? null : i}
                class="w-full flex items-center justify-between px-5 py-4 text-left transition-colors
                       {open === i ? 'bg-\[\#E63329\] text-white' : 'bg-\[var(--bg-card)\] text-\[var(--fg)\] hover:bg-gray-500'}">
                <span class="font-medium text-sm">{item.q}</span>
                <span class="ml-3 shrink-0 w-6 h-6 rounded-full flex items-center justify-center
                             {open === i ? 'bg-white/20' : 'bg-\[\#E63329\]\/10'}">
                  <svg class="w-3 h-3 transition-transform {open === i ? 'rotate-180' : ''}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="{open === i ? 'M5 15l7-7 7 7' : 'M19 9l-7 7-7-7'}"/>
                  </svg>
                </span>
              </button>
              {#if open === i}
                <div class="px-5 py-4 bg-primary border-t border-white/10 animate-fade-in">
                  <p class="text-white/90 text-sm leading-relaxed">{item.a}</p>
                </div>
              {/if}
            </div>
          {/each}
        </div>

        <div class="mt-6">
          <a href="/faq" class="inline-flex items-center gap-2 px-6 py-3 bg-\[\#E63329\] text-white font-semibold rounded-xl hover:bg-\[\#c5261d\] transition-colors">
            {$t.faqShort.seeMore}
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
          </a>
        </div>
      </div>

      <div class="rounded-2xl overflow-hidden aspect-4/3 bg-gray-200 flex items-center justify-center">
        <svg class="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
        </svg>
      </div>
    </div>
  </div>
</section>
