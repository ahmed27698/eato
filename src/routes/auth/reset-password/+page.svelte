<script lang="ts">
    import { goto } from "$app/navigation";
    import { toast } from "$lib/stores/toast";
    import { i18n } from "$lib/i18n/index";
    const { t } = i18n;

    let password = $state("");
    let confirm = $state("");
    let loading = $state(false);
    let error = $state("");

    async function handleSubmit(e: Event) {
        e.preventDefault();
        error = "";
        if (password.length < 6) {
            error = "Password must be at least 6 characters";
            return;
        }
        if (password !== confirm) {
            error = "Passwords do not match";
            return;
        }
        loading = true;
        await new Promise((r) => setTimeout(r, 900));
        loading = false;
        toast.success("Password reset successfully!");
        goto("/auth/signin");
    }
</script>

<svelte:head><title>Reset Password – Eato</title></svelte:head>

<div class="w-full max-w-md animate-fade-in">
    <div
        class="w-14 h-14 bg-[#E63329]/10 rounded-2xl flex items-center justify-center mb-6"
    >
        <svg
            class="w-7 h-7 text-[#E63329]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            ><path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"
            /></svg
        >
    </div>

    <h1 class="text-2xl font-bold text-(--fg) mb-1">{$t.auth.resetTitle}</h1>
    <p class="text-gray-500 text-sm mb-8">{$t.auth.resetSub}</p>

    {#if error}
        <div
            class="mb-4 px-4 py-3 bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl"
        >
            {error}
        </div>
    {/if}

    <form onsubmit={handleSubmit} class="space-y-4">
        <div>
            <label
                for="password"
                class="block text-sm font-medium text-(--fg) mb-1"
                >{$t.auth.password}</label
            >
            <input
                bind:value={password}
                type="password"
                required
                class="w-full px-4 py-3 rounded-xl border border-(--border) bg-(--bg-card) text-(--fg) text-sm outline-none focus:border-[#E63329] transition-colors"
                placeholder="New password"
            />
            <!-- Strength indicator -->
            {#if password}
                <div class="flex gap-1 mt-2">
                    {#each [1, 2, 3, 4] as level}
                        <div
                            class="h-1 flex-1 rounded-full transition-colors {password.length >=
                            level * 2
                                ? password.length >= 8
                                    ? 'bg-green-400'
                                    : 'bg-yellow-400'
                                : 'bg-gray-200'}"
                        ></div>
                    {/each}
                </div>
                <p
                    class="text-xs mt-1 {password.length >= 8
                        ? 'text-green-500'
                        : 'text-yellow-500'}"
                >
                    {password.length >= 8
                        ? "Strong"
                        : "Weak – use 8+ characters"}
                </p>
            {/if}
        </div>
        <div>
            <label
                for="confirm"
                class="block text-sm font-medium text-(--fg) mb-1"
                >{$t.auth.confirmPassword}</label
            >
            <input
                bind:value={confirm}
                type="password"
                required
                class="w-full px-4 py-3 rounded-xl border {confirm &&
                confirm !== password
                    ? 'border-red-400'
                    : 'border-(--border)'} bg-(--bg-card) text-(--fg) text-sm outline-none focus:border-[#E63329] transition-colors"
                placeholder="Confirm new password"
            />
            {#if confirm && confirm !== password}<p
                    class="text-red-500 text-xs mt-1"
                >
                    Passwords don't match
                </p>{/if}
        </div>
        <button
            type="submit"
            disabled={loading}
            class="w-full py-3 bg-[#E63329] hover:bg-[#c5261d] disabled:opacity-60 text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-2"
        >
            {#if loading}<div
                    class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"
                ></div>{/if}
            {$t.auth.reset}
        </button>
    </form>
</div>
