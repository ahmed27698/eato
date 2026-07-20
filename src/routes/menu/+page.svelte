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
    let activeTab = $state("all");
    let page = $state(1);
    let search = $state("");
    const PER_PAGE = 8;

    const tabs = [
        { key: "all", label: "All" },
        { key: "Breakfast", label: "Breakfast" },
        { key: "Lunch", label: "Lunch" },
        { key: "Dinner", label: "Dinner" },
        { key: "Snack", label: "Snacks" },
    ];

    let filtered = $derived(
        recipes.filter((r) => {
            const matchTab =
                activeTab === "all" || r.mealType.includes(activeTab);
            const matchSearch =
                !search ||
                r.name.toLowerCase().includes(search.toLowerCase()) ||
                r.cuisine.toLowerCase().includes(search.toLowerCase());
            return matchTab && matchSearch;
        }),
    );
    let paginated = $derived(filtered.slice(0, page * PER_PAGE));

    onMount(async () => {
        try {
            const res = await fetchRecipes(50);
            recipes = res.recipes;
        } catch {
        } finally {
            loading = false;
        }
    });
</script>

<svelte:head><title>Menu – Eato</title></svelte:head>

<HeroSection title={$t.menu.title} subtitle={$t.menu.sub} image="https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=900&q=80" />

<section class="py-20 bg-(--bg)">
    <div class="max-w-7xl mx-auto px-6">
        <h2 class="text-2xl font-bold text-(--fg) mb-2">
            {$t.menu.flavorTitle}
        </h2>
        <p class="text-gray-500 text-sm mb-8">{$t.menu.flavorSub}</p>

        <!-- Search + Tabs -->
        <div class="flex flex-col sm:flex-row gap-4 mb-8">
            <div class="relative flex-1 max-w-sm">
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
                    placeholder="Search dishes..."
                    class="w-full pl-10 pr-4 py-2 rounded-xl border border-(--border) bg-(--bg-card) text-(--fg) text-sm outline-none focus:border-primary transition-colors"
                />
            </div>
            <div class="flex gap-2 overflow-x-auto pb-1">
                {#each tabs as tab}
                    <button
                        onclick={() => {
                            activeTab = tab.key;
                            page = 1;
                        }}
                        class="shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all
                   {activeTab === tab.key
                            ? 'bg-primary text-white'
                            : 'bg-(--bg-card) text-(--fg) hover:bg-primary/10'}"
                    >
                        {tab.label}
                    </button>
                {/each}
            </div>
        </div>

        {#if loading}
            <SkeletonGrid count={8} />
        {:else if filtered.length === 0}
            <div class="text-center py-20">
                <p class="text-4xl mb-4">🍽️</p>
                <p class="text-gray-500">
                    No dishes found. Try a different search.
                </p>
            </div>
        {:else}
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {#each paginated as recipe}
                    <RecipeCard {recipe} />
                {/each}
            </div>
            {#if paginated.length < filtered.length}
                <div class="text-center mt-10">
                    <button
                        onclick={() => page++}
                        class="px-8 py-3 bg-primary text-white font-semibold rounded-xl hover:bg-[#c5261d] transition-colors"
                        >Load More</button
                    >
                </div>
            {/if}
        {/if}
    </div>
</section>

<FAQSection />
<ReviewsSection />
