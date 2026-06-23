<script lang="ts">
  import { toast } from '$lib/stores/toast';
  const icons: Record<string, string> = {
    success: '✓', error: '✕', info: 'ℹ', warning: '⚠'
  };
  const colors: Record<string, string> = {
    success: 'bg-green-500', error: 'bg-red-500', info: 'bg-blue-500', warning: 'bg-yellow-500'
  };
</script>

<div class="fixed bottom-6 right-6 z-9999 flex flex-col gap-3 pointer-events-none" aria-live="polite">
  {#each $toast as t (t.id)}
    <div class="pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl shadow-xl text-white text-sm min-w-64 max-w-sm animate-fade-in-up {colors[t.type]}">
      <span class="font-bold">{icons[t.type]}</span>
      <span class="flex-1">{t.message}</span>
      <button onclick={() => toast.remove(t.id)} class="opacity-70 hover:opacity-100 transition-opacity text-lg leading-none">&times;</button>
    </div>
  {/each}
</div>
