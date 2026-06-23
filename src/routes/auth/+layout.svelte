<script lang="ts">
    import Toast from "$lib/components/ui/Toast.svelte";
    import { themeStore } from "$lib/stores/theme";
    import { onMount } from "svelte";

    let { children } = $props();
    onMount(() => themeStore.init());
</script>

<div class="min-h-screen bg-(--bg) flex">
    <div
        class="hidden lg:flex w-1/2 bg-linear-to-br from-[#E63329] via-[#c5261d] to-[#a01f17] flex-col items-center justify-center p-12 relative overflow-hidden"
    >
        <div
            class="absolute top-0 right-0 w-64 h-64 rounded-full bg-white/5 -translate-y-1/2 translate-x-1/3"
        ></div>
        <div
            class="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-white/5 translate-y-1/2 -translate-x-1/4"
        ></div>
        <a href="/" class="flex items-center gap-3 mb-12">
            <div
                class="w-10 h-10 bg-[#F5A623] rounded-full flex items-center justify-center"
            >
                <svg
                    class="w-5 h-5 text-white"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    ><path
                        d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"
                    /></svg
                >
            </div>
            <span class="text-white text-2xl font-bold">EATO</span>
        </a>
        <blockquote
            class="text-white/90 text-center text-lg font-medium leading-relaxed max-w-sm"
        >
            "Passion for Flavor, Excellence in Every Dish"
        </blockquote>
        <p class="text-white/60 text-sm mt-4 text-center">
            Join thousands of food lovers who trust Eato for exceptional dining.
        </p>
        <div class="mt-10 flex gap-3">
            {#each ["🍕", "🥗", "🍜", "🥩", "🍰"] as emoji}
                <span class="text-2xl animate-pulse-slow">{emoji}</span>
            {/each}
        </div>
    </div>
    <div class="flex-1 flex items-center justify-center p-6 lg:p-12">
        {@render children()}
    </div>
</div>
<Toast />
