<script lang="ts">
    import { onMount } from "svelte";
    import HeroSection from "$lib/components/sections/HeroSection.svelte";
    import FAQSection from "$lib/components/sections/FAQSection.svelte";
    import ReviewsSection from "$lib/components/sections/ReviewsSection.svelte";
    import RecipeCard from "$lib/components/ui/RecipeCard.svelte";
    import SkeletonGrid from "$lib/components/ui/SkeletonGrid.svelte";
    import { fetchRecipes } from "$lib/utils/api";
    import { i18n } from "$lib/i18n/index";
    import type { Recipe } from "$lib/utils/api";
    const { t } = i18n;

    let recipes = $state<Recipe[]>([]);
    let loading = $state(true);
    let search = $state("");

    let filtered = $derived(
        recipes.filter(
            (r) =>
                !search ||
                r.name.toLowerCase().includes(search.toLowerCase()) ||
                r.cuisine.toLowerCase().includes(search.toLowerCase()) ||
                r.tags.some((tag) =>
                    tag.toLowerCase().includes(search.toLowerCase()),
                ),
        ),
    );

    onMount(async () => {
        try {
            const res = await fetchRecipes(30);
            recipes = res.recipes;
        } catch {
        } finally {
            loading = false;
        }
    });
</script>

<svelte:head><title>Insights – Eato</title></svelte:head>

<HeroSection title={$t.insights.title} subtitle={$t.insights.sub} image="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900&q=80" />

<section class="py-20 bg-(--bg)">
    <div class="max-w-7xl mx-auto px-6">
        <h2 class="text-2xl font-bold text-(--fg) mb-2">
            {$t.insights.insightsTitle}
        </h2>
        <p class="text-gray-500 text-sm mb-6">{$t.insights.insightsSub}</p>

        <!-- Search -->
        <div class="relative max-w-md mb-10">
            <svg
                class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                ><path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                /></svg
            >
            <input
                bind:value={search}
                placeholder={$t.insights.search}
                class="w-full pl-10 pr-4 py-3 rounded-xl border border-(--border) bg-(--bg-card) text-(--fg) text-sm outline-none focus:border-primary transition-colors"
            />
        </div>

        {#if loading}
            <SkeletonGrid count={6} />
        {:else if filtered.length === 0}
            <div class="text-center py-20">
                <p class="text-4xl mb-4">📰</p>
                <p class="text-gray-500">No articles found.</p>
            </div>
        {:else}
            <!-- Featured post -->
            {#if filtered.length > 0 && !search}
                <div
                    class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12 bg-(--bg-card) rounded-3xl overflow-hidden border border-(--border) hover:shadow-lg transition-shadow"
                >
                    <div
                        class="aspect-video bg-gray-200 flex items-center justify-center"
                    >
                        <img
                            src={filtered[0].image}
                            alt={filtered[0].name}
                            class="w-full h-full object-cover"
                            loading="lazy"
                        />
                    </div>
                    <div class="p-8 flex flex-col justify-center">
                        <div class="flex gap-2 mb-3">
                            {#each filtered[0].tags.slice(0, 2) as tag}
                                <span
                                    class="px-2 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full"
                                    >{tag}</span
                                >
                            {/each}
                        </div>
                        <h3
                            class="text-xl font-bold text-(--fg) mb-3 leading-snug"
                        >
                            {filtered[0].name}
                        </h3>
                        <p class="text-gray-500 text-sm leading-relaxed mb-6">
                            In recent years, there has been a significant shift
                            towards plant-based dining in restaurants reflecting
                            health trends and environmental sustainability
                            awareness among consumers.
                        </p>
                        <div
                            class="flex items-center gap-4 text-xs text-gray-400 mb-6"
                        >
                            <span
                                >⏱ {filtered[0].prepTimeMinutes +
                                    filtered[0].cookTimeMinutes} min</span
                            >
                            <span>👥 {filtered[0].servings} servings</span>
                            <span>🍽 {filtered[0].cuisine}</span>
                        </div>
                        <a
                            href="/menu/{filtered[0].id}"
                            class="inline-flex items-center gap-2 px-5 py-2 bg-primary text-white text-sm font-semibold rounded-xl hover:bg-[#c5261d] transition-colors w-fit"
                        >
                            {$t.insights.readMore}
                            <svg
                                class="w-4 h-4"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                ><path
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    stroke-width="2"
                                    d="M9 5l7 7-7 7"
                                /></svg
                            >
                        </a>
                    </div>
                </div>
            {/if}

            <!-- Grid -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {#each search ? filtered : filtered.slice(1) as recipe}
                    <RecipeCard {recipe} />
                {/each}
            </div>
        {/if}
    </div>
</section>

<FAQSection />
<ReviewsSection />
