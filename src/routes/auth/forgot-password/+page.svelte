<script lang="ts">
    import { auth } from "$lib/stores/auth";
    import { toast } from "$lib/stores/toast";
    import { i18n } from "$lib/i18n/index";
    const { t } = i18n;

    let email = $state("");
    let loading = $state(false);
    let sent = $state(false);

    async function handleSubmit(e: Event) {
        e.preventDefault();
        loading = true;
        await auth.forgotPassword(email);
        loading = false;
        sent = true;
        toast.success("Reset link sent! Check your email.");
    }
</script>

<svelte:head><title>Forgot Password – Eato</title></svelte:head>

<div class="w-full max-w-md animate-fade-in">
    <a href="/" class="flex items-center gap-2 mb-8 lg:hidden">
        <div
            class="w-8 h-8 bg-primary rounded-full flex items-center justify-center"
        >
            <svg
                class="w-4 h-4 text-white"
                fill="currentColor"
                viewBox="0 0 24 24"
                ><path
                    d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"
                /></svg
            >
        </div>
        <span class="text-(--fg) font-bold text-lg">EATO</span>
    </a>

    {#if !sent}
        <div
            class="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6"
        >
            <svg
                class="w-7 h-7 text-primary"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                ><path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                /></svg
            >
        </div>
        <h1 class="text-2xl font-bold text-(--fg) mb-1">
            {$t.auth.forgotTitle}
        </h1>
        <p class="text-gray-500 text-sm mb-8">{$t.auth.forgotSub}</p>
        <form onsubmit={handleSubmit} class="space-y-4">
            <div>
                <label
                    for="email"
                    class="block text-sm font-medium text-(--fg) mb-1"
                    >{$t.auth.email}</label
                >
                <input
                    bind:value={email}
                    type="email"
                    required
                    autocomplete="email"
                    class="w-full px-4 py-3 rounded-xl border border-(--border) bg-(--bg-card) text-(--fg) text-sm outline-none focus:border-primary transition-colors"
                    placeholder="you@example.com"
                />
            </div>
            <button
                type="submit"
                disabled={loading}
                class="w-full py-3 bg-primary hover:bg-[#c5261d] disabled:opacity-60 text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-2"
            >
                {#if loading}<div
                        class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"
                    ></div>{/if}
                {$t.auth.sendLink}
            </button>
        </form>
    {:else}
        <div class="text-center">
            <div
                class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
            >
                <svg
                    class="w-8 h-8 text-green-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    ><path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M5 13l4 4L19 7"
                    /></svg
                >
            </div>
            <h2 class="text-xl font-bold text-(--fg) mb-2">Email sent!</h2>
            <p class="text-gray-500 text-sm mb-8">
                Check your inbox at <strong>{email}</strong> for a reset link.
            </p>
        </div>
    {/if}

    <a
        href="/auth/signin"
        class="flex items-center justify-center gap-2 mt-6 text-sm text-gray-500 hover:text-(--fg) transition-colors"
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
        {$t.auth.backToLogin}
    </a>
</div>
