<script lang="ts">
  import type { Recipe } from '$lib/utils/api';
  interface Props { recipe: Recipe; }
  let { recipe }: Props = $props();
</script>

<a href="/menu/{recipe.id}" class="group bg-(--bg-card) rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col">
  <div class="relative overflow-hidden aspect-4/3">
    <img
      src={recipe.image}
      alt={recipe.name}
      class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      loading="lazy"
    />
    <div class="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
    <div class="absolute top-3 left-3 flex gap-2">
      {#each recipe.mealType as type}
        <span class="px-2 py-1 bg-primary text-white text-xs font-semibold rounded-full">{type}</span>
      {/each}
    </div>
    <div class="absolute top-3 right-3 flex items-center gap-1 bg-black/50 rounded-full px-2 py-1">
      <svg class="w-3 h-3 text-secondary" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
      <span class="text-white text-xs font-bold">{recipe.rating}</span>
    </div>
  </div>

  <div class="p-4 flex flex-col flex-1">
    <h3 class="font-semibold text-(--fg) mb-1 line-clamp-2 group-hover:text-primary transition-colors">{recipe.name}</h3>
    <div class="flex items-center gap-3 text-xs text-gray-500 mb-3">
      <span class="flex items-center gap-1">
        <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
        {recipe.prepTimeMinutes + recipe.cookTimeMinutes}m
      </span>
      <span class="flex items-center gap-1">
        <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
        {recipe.servings}
      </span>
      <span class="px-2 py-0.5 rounded-full text-[10px] font-medium
        {recipe.difficulty === 'Easy' ? 'bg-green-100 text-green-700' :
         recipe.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}">
        {recipe.difficulty}
      </span>
    </div>

    <div class="mt-auto flex items-center justify-between">
      <span class="text-xs text-gray-400">{recipe.cuisine}</span>
      <span class="text-xs text-gray-400">{recipe.caloriesPerServing} cal</span>
    </div>
  </div>
</a>
