<script lang="ts">
    import HeroSection from "$lib/components/sections/HeroSection.svelte";
    import FAQSection from "$lib/components/sections/FAQSection.svelte";
    import ReviewsSection from "$lib/components/sections/ReviewsSection.svelte";
    import { i18n } from "$lib/i18n/index";
    const { t } = i18n;
</script>

<svelte:head><title>About Us – Eato</title></svelte:head>

<HeroSection title={$t.about.title} image="https://images.unsplash.com/photo-1552566626-52f8b828add9?w=900&q=80" />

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
                <img
                    src="https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=800&q=80"
                    alt={$t.about.storyTitle}
                    class="w-full h-full object-cover"
                    loading="lazy"
                />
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
            {#each $t.about.team as member, i}
                <div class="group">
                    <div
                        class="aspect-square rounded-2xl bg-gray-200 mb-4 overflow-hidden flex items-center justify-center group-hover:shadow-xl transition-shadow"
                    >
                        <img
                            src={[
                                'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500&q=80',
                                'https://images.unsplash.com/photo-1607631568010-a87245c0daf8?w=500&q=80',
                                'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=500&q=80'
                            ][i % 3]}
                            alt={member.name}
                            class="w-full h-full object-cover"
                            loading="lazy"
                        />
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
