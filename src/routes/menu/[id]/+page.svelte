<script lang="ts">
    import { page } from "$app/stores";
    import { onMount } from "svelte";
    import { fetchRecipe, fetchRecipes } from "$lib/utils/api";
    import RecipeCard from "$lib/components/ui/RecipeCard.svelte";
    import FAQSection from "$lib/components/sections/FAQSection.svelte";
    import type { Recipe } from "$lib/utils/api";

    let recipe = $state<Recipe | null>(null);
    let related = $state<Recipe[]>([]);
    let loading = $state(true);
    let error = $state("");
    let pageTitle = $state("Recipe – Eato");

    onMount(async () => {
        try {
            const id = $page.params.id;
            if (!id) throw new Error("Recipe ID missing");
            recipe = await fetchRecipe(id);
            if (recipe) pageTitle = `${recipe.name} – Eato`;
            const res = await fetchRecipes(5);
            related = res.recipes
                .filter((r) => r.id !== Number(id))
                .slice(0, 4);
        } catch {
            error = "Recipe not found";
        } finally {
            loading = false;
        }
    });
</script>

<svelte:head><title>{pageTitle}</title></svelte:head>

{#if loading}
    <div class="min-h-screen flex items-center justify-center">
        <div
            class="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"
        ></div>
    </div>
{:else if error || !recipe}
    <div class="min-h-screen flex items-center justify-center text-center px-6">
        <div>
            <p class="text-6xl mb-4">🍽️</p>
            <h1 class="text-2xl font-bold text-(--fg) mb-2">
                Recipe not found
            </h1>
            <a href="/menu" class="text-primary hover:underline"
                >← Back to Menu</a
            >
        </div>
    </div>
{:else}
    <div class="relative h-72 sm:h-96 bg-gray-200">
        <img
            src={recipe.image}
            alt={recipe.name}
            class="w-full h-full object-cover"
            loading="lazy"
        />
        <div
            class="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent"
        ></div>
        <div class="absolute bottom-6 left-6 right-6">
            <div class="flex flex-wrap gap-2 mb-3">
                {#each recipe.tags as tag}
                    <span
                        class="px-3 py-1 bg-primary text-white text-xs font-semibold rounded-full"
                        >{tag}</span
                    >
                {/each}
            </div>
            <h1 class="text-3xl sm:text-4xl font-bold text-white">
                {recipe.name}
            </h1>
        </div>
    </div>

    <div class="max-w-5xl mx-auto px-6 py-12">
        <div
            class="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10 p-6 bg-(--bg-card) rounded-2xl"
        >
            {#each [{ label: "Prep Time", value: `${recipe.prepTimeMinutes} min` }, { label: "Cook Time", value: `${recipe.cookTimeMinutes} min` }, { label: "Servings", value: `${recipe.servings} people` }, { label: "Difficulty", value: recipe.difficulty }] as m}
                <div class="text-center">
                    <p class="text-gray-500 text-xs mb-1">{m.label}</p>
                    <p class="font-bold text-(--fg)">{m.value}</p>
                </div>
            {/each}
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div class="space-y-8">
                <div>
                    <h2 class="text-xl font-bold text-(--fg) mb-4">
                        Ingredients
                    </h2>
                    <ul class="space-y-2">
                        {#each recipe.ingredients as ing}
                            <li
                                class="flex items-center gap-3 text-sm text-(--fg)"
                            >
                                <span
                                    class="w-2 h-2 bg-primary rounded-full shrink-0"
                                ></span>
                                {ing}
                            </li>
                        {/each}
                    </ul>
                </div>
                <div class="p-5 bg-secondary/10 rounded-2xl">
                    <h3 class="font-bold text-(--fg) mb-3">Nutrition</h3>
                    <div class="space-y-2 text-sm">
                        <div class="flex justify-between">
                            <span class="text-gray-500">Calories</span><span
                                class="font-semibold text-(--fg)"
                                >{recipe.caloriesPerServing} kcal</span
                            >
                        </div>
                        <div class="flex justify-between">
                            <span class="text-gray-500">Cuisine</span><span
                                class="font-semibold text-(--fg)"
                                >{recipe.cuisine}</span
                            >
                        </div>
                        <div class="flex justify-between">
                            <span class="text-gray-500">Rating</span>
                            <span
                                class="flex items-center gap-1 font-semibold text-(--fg)"
                            >
                                <svg
                                    class="w-3 h-3 text-secondary"
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                    ><path
                                        d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                                    /></svg
                                >
                                {recipe.rating} ({recipe.reviewCount})
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <div class="lg:col-span-2">
                <h2 class="text-xl font-bold text-(--fg) mb-6">Instructions</h2>
                <ol class="space-y-5">
                    {#each recipe.instructions as step, i}
                        <li class="flex gap-4">
                            <span
                                class="shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold"
                                >{i + 1}</span
                            >
                            <p class="text-(--fg) text-sm leading-relaxed pt-1">
                                {step}
                            </p>
                        </li>
                    {/each}
                </ol>
                <div class="mt-8">
                    <a
                        href="/reservation"
                        class="inline-flex items-center gap-2 px-8 py-3 bg-primary text-white font-semibold rounded-xl hover:bg-[#c5261d] transition-colors"
                    >
                        Book a Table to Try This
                    </a>
                </div>
            </div>
        </div>

        {#if related.length > 0}
            <div class="mt-16">
                <h2 class="text-xl font-bold text-(--fg) mb-6">
                    Related Recipes
                </h2>
                <div
                    class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    {#each related as r}
                        <RecipeCard recipe={r} />
                    {/each}
                </div>
            </div>
        {/if}
    </div>

    <FAQSection />
{/if}
