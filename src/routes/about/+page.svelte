<script lang="ts">
    import HeroSection from "$lib/components/sections/HeroSection.svelte";
    import FAQSection from "$lib/components/sections/FAQSection.svelte";
    import ReviewsSection from "$lib/components/sections/ReviewsSection.svelte";
    import { i18n } from "$lib/i18n/index";
    const { t } = i18n;
</script>

<svelte:head><title>About Us – Eato</title></svelte:head>

<HeroSection title={$t.about.title} />

<!-- Story + Stats -->
<section class="py-20 bg-\[\#F5A623\]">
    <div class="max-w-7xl mx-auto px-6">
        <div class="text-center mb-12">
            <h2
                class="text-2xl sm:text-3xl font-bold text-\[\#1a1a1a\] uppercase"
            >
                {$t.about.storyTitle}
            </h2>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div
                class="rounded-2xl overflow-hidden aspect-video bg-gray-200 flex items-center justify-center"
            >
                <svg
                    class="w-16 h-16 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    ><path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="1"
                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    /></svg
                >
            </div>
            <div class="space-y-4">
                {#each [{ v: "100%", l: "Happy Customers Served Daily" }, { v: "50+", l: "Unique Dishes" }, { v: "1000+", l: "Customers Daily" }] as s}
                    <div
                        class="flex items-center gap-4 bg-white/20 rounded-xl px-5 py-3"
                    >
                        <span class="text-3xl font-bold text-\[\#1a1a1a\]"
                            >{s.v}</span
                        >
                        <span class="text-sm text-\[\#1a1a1a\]/70">{s.l}</span>
                    </div>
                {/each}
                <p class="text-\[\#1a1a1a\]/70 text-sm leading-relaxed">
                    {$t.about.storyBody}
                </p>
            </div>
        </div>
    </div>
</section>

<!-- Team -->
<section class="py-20 bg-\[var\(--bg\)\]">
    <div class="max-w-7xl mx-auto px-6 text-center">
        <h2 class="text-2xl sm:text-3xl font-bold text-\[var\(--fg\)\] mb-2">
            {$t.about.teamTitle}
        </h2>
        <p class="text-gray-500 text-sm mb-12 max-w-lg mx-auto">
            {$t.about.teamSub}
        </p>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {#each $t.about.team as member}
                <div class="group">
                    <div
                        class="aspect-square rounded-2xl bg-gray-200 mb-4 overflow-hidden flex items-center justify-center group-hover:shadow-xl transition-shadow"
                    >
                        <svg
                            class="w-16 h-16 text-gray-400"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            ><path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-width="1"
                                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                            /></svg
                        >
                    </div>
                    <h3 class="font-bold text-\[var\(--fg\)\]">
                        {member.name}
                    </h3>
                    <p class="text-gray-500 text-sm">{member.role}</p>
                </div>
            {/each}
        </div>
    </div>
</section>

<FAQSection />
<ReviewsSection />
