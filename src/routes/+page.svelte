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

    const team = [
        { name: "Olivia Martinez", role: "Pastry Chef" },
        { name: "James Carter", role: "Head Chef" },
        { name: "Daniel Wong", role: "Restaurant Manager" },
    ];

    const qualities = [
        {
            icon: '<svg width="20" height="20" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0.75 10.125H1.193H1.194C1.536 10.125 1.877 10 2.138 9.75V9.75V9.75C2.659 9.25 3.505 9.25 4.026 9.75V9.75V9.75C4.547 10.25 5.393 10.25 5.914 9.75V9.75V9.75C6.435 9.25 7.281 9.25 7.802 9.75V9.75V9.75C8.323 10.25 9.169 10.25 9.69 9.75V9.75V9.75C10.211 9.25 11.057 9.25 11.578 9.75V9.75V9.75C12.099 10.25 12.945 10.25 13.466 9.75V9.75V9.75C13.987 9.25 14.833 9.25 15.354 9.75V9.75V9.75C15.615 10 15.956 10.125 16.298 10.125H16.742" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M8.78615 6.75H2.38315C2.00315 6.75 1.63815 6.599 1.36915 6.33V6.33C0.526147 5.487 0.603147 4.099 1.53315 3.354L1.67715 3.239C3.68915 1.628 6.19015 0.75 8.76715 0.75V0.75V0.75C11.3441 0.75 13.8441 1.628 15.8561 3.239L16.0001 3.354C16.9301 4.099 17.0071 5.487 16.1641 6.33V6.33C15.8951 6.599 15.5311 6.75 15.1501 6.75H8.74715" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path fill-rule="evenodd" clip-rule="evenodd" d="M0.75 13.75V13.75C0.75 13.198 1.198 12.75 1.75 12.75H15.745C16.297 12.75 16.745 13.198 16.745 13.75V13.75C16.745 14.407 16.592 15.056 16.298 15.644V15.644C15.958 16.322 15.266 16.75 14.509 16.75H2.985C2.228 16.75 1.536 16.322 1.197 15.645V15.645C0.903 15.056 0.75 14.408 0.75 13.75Z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
            title: "Exquisite Quality Ingredients",
            desc: "We source only the finest, freshest ingredients for every dish.",
        },
        {
            icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M15.51 8.52L13.52 10.52" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M13.3899 6.41L11.3999 8.4" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M17.6299 10.64L15.6299 12.64" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path fill-rule="evenodd" clip-rule="evenodd" d="M7.9538 9.456L7.6138 12.662C7.5498 13.262 7.7608 13.858 8.1878 14.285L9.8158 15.913C10.2528 16.35 10.8678 16.56 11.4808 16.482L14.6198 16.082C15.9358 15.914 17.1598 15.314 18.0978 14.376L20.4018 12.072C21.1818 11.292 21.1818 10.028 20.4018 9.248L14.7538 3.6C13.9738 2.82 12.7098 2.82 11.9298 3.6L9.6748  5.853C8.7058 6.822 8.0988 8.094 7.9538 9.456Z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M10.1398 16.213L5.73981 20.614C5.16081 21.194 4.16381 21.136 3.51381 20.486V20.486C2.86381 19.836 2.80681 18.839 3.38581 18.26L7.82781 13.818" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
            title: "Customer Reviews",
            desc: "Our guests consistently rate us 5 stars for taste and service.",
        },
        {
            icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M13 5C13.8284 5 14.5 4.32843 14.5 3.5C14.5 2.67157 13.8284 2 13 2C12.1716 2 11.5 2.67157 11.5 3.5C11.5 4.32843 12.1716 5 13 5Z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path fill-rule="evenodd" clip-rule="evenodd" d="M5.625 22H3.875C3.392 22 3 21.608 3 21.125V15.875C3 15.392 3.392 15 3.875 15H5.625C6.108 15 6.5 15.392 6.5 15.875V21.125C6.5 21.608 6.108 22 5.625 22Z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M11.75 18.5H13.791C14.17 18.5 14.538 18.378 14.841 18.15L16.955 16.564C17.483 16.168 18.221 16.221 18.688 16.687V16.687C19.206 17.205 19.206 18.044 18.688 18.561L16.874 20.375C16.386 20.863 15.763 21.197 15.086 21.332L12.522 21.845C12.014 21.946 11.489 21.934 10.986 21.808L8.667 21.23C8.39 21.16 8.105 21.125 7.819 21.125H6.5" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M11.75 18.5H13.049C13.781 18.5 14.375 17.907 14.375 17.174V16.909C14.375 16.301 13.961 15.771 13.371 15.624L11.366 15.123C11.04 15.041 10.705 15 10.369 15V15C9.558 15 8.764 15.24 8.09 15.69L6.5 16.75" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M21 12H5" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 12C20 8.134 16.866 5 13 5C9.134 5 6 8.134 6 12" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
            title: "Expert Culinary Team",
            desc: "Handpicked chefs with decades of combined culinary experience.",
        },
        {
            icon: '<svg width="24" height="24"  viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10.0001 6L9.79498 4.53554C9.70558 3.89734 9.89707 3.25171 10.32 2.76545C10.7429 2.27919 11.3557 2 12.0001 2V2C12.6445 2 13.2574 2.27919 13.6803 2.76545C14.1032 3.25171 14.2946 3.89734 14.2052 4.53554L14.0001 6" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M19 11V8C19 6.89543 18.1046 6 17 6H14" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 6H7C5.89543 6 5 6.89543 5 8V19C5 20.1046 5.89543 21 7 21H10" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path fill-rule="evenodd" clip-rule="evenodd" d="M17 14.6781C16.0104 14.109 14.8974 13.7888 13.7566 13.7452C13.5599 13.7321 13.3666 13.8014 13.2231 13.9366C13.0796 14.0717 12.9987 14.2605 13 14.4576V19.3439C13.005 19.7229 13.3035 20.0327 13.682 20.0518C14.8528 20.0665 15.9983 20.3939 17 21C18.0017 20.3939 19.1473 20.0665 20.318 20.0518C20.6965 20.0327 20.9951 19.7229 21 19.3439V14.4576C21.0013 14.2605 20.9205 14.0717 20.7769 13.9366C20.6334 13.8014 20.4401 13.7321 20.2434 13.7452C19.1027 13.7888 17.9896 14.109 17 14.6781Z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M17 14.6777V21" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
            title: "Dining Atmosphere",
            desc: "An elegant, warm environment perfect for every occasion.",
        },
    ];

    onMount(async () => {
        try {
            const res = await fetchRecipes(8);
            recipes = res.recipes;
        } catch {
        } finally {
            loading = false;
        }
    });
</script>

<svelte:head>
    <title>Eato – Savor the rich flavors</title>
    <meta
        name="description"
        content="Experience the finest culinary journey at Eato restaurant."
    />
</svelte:head>

<!-- Hero -->
<HeroSection />

<!-- Stats + Story -->
<section class="py-20 bg-secondary">
    <div class="max-w-7xl mx-auto px-6">
        <h2
            class="text-center text-2xl sm:text-3xl font-bold text-dark mb-12 uppercase tracking-wide"
        >
            {$t.home.sectionTitle}
        </h2>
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
            <div class="space-y-6">
                {#each [{ val: $t.home.stat1, label: $t.home.stat1Label }, { val: $t.home.stat2, label: $t.home.stat2Label }, { val: $t.home.stat3, label: $t.home.stat3Label }] as stat}
                    <div
                        class="flex items-center gap-4 bg-white/20 rounded-xl px-5 py-3"
                    >
                        <span class="text-3xl font-bold text-dark"
                            >{stat.val}</span
                        >
                        <span class="text-sm font-medium text-dark/70"
                            >{stat.label}</span
                        >
                    </div>
                {/each}
                <p class="text-dark/70 text-sm leading-relaxed">
                    Experience a world of culinary excellence where passion and
                    precision come together, offering meticulously crafted
                    flavors and exceptional service.
                </p>
            </div>
        </div>
    </div>
</section>

<!-- Signature Menu -->
<section class="py-20 bg-bg-(--bg)">
    <div class="max-w-7xl mx-auto px-6">
        <div class="flex items-center justify-between mb-10">
            <div>
                <h2 class="text-2xl sm:text-3xl font-bold text-(--fg)">
                    {$t.home.signatureMenu}
                </h2>
                <p class="text-gray-500 text-sm mt-1 max-w-md">
                    {$t.home.signatureMenuSub}
                </p>
            </div>
            <div class="flex gap-2">
                <button
                    aria-label="Previous"
                    class="w-9 h-9 rounded-full border border-(--border) flex items-center justify-center hover:bg-primary hover:border-primary hover:text-white transition-colors"
                >
                    <svg
                        class="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        ><path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="2"
                            d="M15 19l-7-7 7-7"
                        /></svg
                    >
                </button>
                <button
                    aria-label="Next"
                    class="w-9 h-9 rounded-full border border-(--border) flex items-center justify-center hover:bg-primary hover:border-primary hover:text-white transition-colors"
                >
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
                </button>
            </div>
        </div>
        {#if loading}
            <SkeletonGrid count={4} />
        {:else}
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {#each recipes.slice(0, 4) as recipe}
                    <RecipeCard {recipe} />
                {/each}
            </div>
        {/if}
    </div>
</section>

<!-- Quality -->
<section class="py-20 bg-[#111]">
    <div class="max-w-7xl mx-auto px-6">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
                <h2 class="text-2xl sm:text-3xl font-bold text-white mb-10">
                    {$t.home.qualityTitle}
                </h2>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {#each qualities as q}
                        <div
                            class="bg-[#222] rounded-2xl p-5 hover:bg-primary/10 transition-colors group"
                        >
                            <span class="text-2xl mb-3 p-3 bg-primary rounded-2xl w-max group-hover:bg-secondary flex justify-center items-center transition-colors text-center">
                                {@html q.icon}
                            </span>
                            <h3
                                class="text-white font-semibold text-sm mb-2 group-hover:text-secondary transition-colors"
                            >
                                {q.title}
                            </h3>
                            <p class="text-gray-400 text-xs leading-relaxed">
                                {q.desc}
                            </p>
                        </div>
                    {/each}
                </div>
                <div class="mt-6">
                    <a
                        href="/about"
                        class="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white font-semibold rounded-xl hover:bg-[#c5261d] transition-colors"
                        >{$t.common.learnMore}</a
                    >
                </div>
            </div>
            <div
                class="rounded-2xl overflow-hidden aspect-4/3 bg-gray-800 flex items-center justify-center"
            >
                <svg
                    class="w-16 h-16 text-gray-600"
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
        </div>
    </div>
</section>

<!-- Team -->
<section class="py-20 bg-bg-(--bg)">
    <div class="max-w-7xl mx-auto px-6 text-center">
        <h2 class="text-2xl sm:text-3xl font-bold text-(--fg) mb-2">
            {$t.home.teamTitle}
        </h2>
        <p class="text-gray-500 text-sm mb-12 max-w-lg mx-auto">
            {$t.home.teamSub}
        </p>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {#each team as member}
                <div class="group">
                    <div
                        class="aspect-square rounded-2xl bg-gray-200 mb-4 overflow-hidden flex items-center justify-center group-hover:shadow-lg transition-shadow"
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
                    <h3 class="font-bold text-(--fg)">{member.name}</h3>
                    <p class="text-gray-500 text-sm">{member.role}</p>
                </div>
            {/each}
        </div>
        <div class="mt-10">
            <a
                href="/about"
                class="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white font-semibold rounded-xl hover:bg-[#c5261d] transition-colors"
                >{$t.common.learnMore}</a
            >
        </div>
    </div>
</section>

<!-- Gallery preview -->
<section class="py-20 bg-(--bg-card)">
    <div class="max-w-7xl mx-auto px-6">
        <h2
            class="text-center text-2xl sm:text-3xl font-bold text-(--fg) mb-10"
        >
            {$t.home.galleryTitle}
        </h2>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
            {#each Array(4) as _, i}
                <div
                    class="aspect-square rounded-2xl bg-gray-200 flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
                >
                    <svg
                        class="w-10 h-10 text-gray-400"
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
            {/each}
        </div>
        <div class="text-center mt-8">
            <a
                href="/gallery"
                class="inline-flex items-center gap-2 px-6 py-3 border-2 border-primary text-primary font-semibold rounded-xl hover:bg-primary hover:text-white transition-all"
                >{$t.common.viewAll}</a
            >
        </div>
    </div>
</section>

<!-- Insights preview -->
<section class="py-20 bg-bg-(--bg)">
    <div class="max-w-7xl mx-auto px-6">
        <h2 class="text-2xl sm:text-3xl font-bold text-(--fg) mb-2">
            {$t.home.insightsTitle}
        </h2>
        <p class="text-gray-500 text-sm mb-10">{$t.home.insightsSub}</p>
        {#if loading}
            <SkeletonGrid count={3} />
        {:else}
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {#each recipes.slice(4, 7) as recipe}
                    <RecipeCard {recipe} />
                {/each}
            </div>
        {/if}
    </div>
</section>

<FAQSection />
<ReviewsSection />
