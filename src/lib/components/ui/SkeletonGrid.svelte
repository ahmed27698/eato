<script lang="ts">
  interface Props { count?: number; }
  let { count = 4 }: Props = $props();
</script>

<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
  {#each Array(count) as _}
    <div class="bg-(--bg-card) rounded-2xl overflow-hidden">
      <div class="skeleton aspect-4/3"></div>
      <div class="p-4 space-y-2">
        <div class="skeleton h-4 rounded w-3/4"></div>
        <div class="skeleton h-3 rounded w-1/2"></div>
        <div class="skeleton h-3 rounded w-1/3"></div>
      </div>
    </div>
  {/each}
</div>
