<script lang="ts">
    import { goto } from "$app/navigation";
    import { auth } from "$lib/stores/auth";
    import { toast } from "$lib/stores/toast";
    import { i18n } from "$lib/i18n/index";
    const { t } = i18n;

    let name = $state("");
    let email = $state("");
    let password = $state("");
    let confirm = $state("");
    let agree = $state(false);
    let showPass = $state(false);
    let loading = $state(false);
    let errors = $state<Record<string, string>>({});

    function validate() {
        const e: Record<string, string> = {};
        if (!name.trim()) e.name = "Name is required";
        if (!email) e.email = "Email is required";
        else if (!/\S+@\S+\.\S+/.test(email)) e.email = "Invalid email";
        if (!password) e.password = "Password is required";
        else if (password.length < 6) e.password = "Min 6 characters";
        if (password !== confirm) e.confirm = "Passwords do not match";
        if (!agree) e.agree = "You must agree to the terms";
        return e;
    }

    async function handleSubmit(e: Event) {
        e.preventDefault();
        errors = validate();
        if (Object.keys(errors).length > 0) return;
        loading = true;
        const result = await auth.signup(name, email, password);
        loading = false;
        if (result.success) {
            toast.success("Account created! Welcome to Eato.");
            goto("/");
        }
    }
</script>

<svelte:head><title>Sign Up – Eato</title></svelte:head>

<div class="w-full max-w-md animate-fade-in">
    <a href="/" class="flex items-center gap-2 mb-8 lg:hidden">
        <div
            class="w-8 h-8 bg-[#E63329] rounded-full flex items-center justify-center"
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

    <h1 class="text-2xl sm:text-3xl font-bold text-(--fg) mb-1">
        {$t.auth.signupTitle}
    </h1>
    <p class="text-gray-500 text-sm mb-8">{$t.auth.signupSub}</p>

    <form onsubmit={handleSubmit} class="space-y-4">
        <div>
            <label for="name" class="block text-sm font-medium text-(--fg) mb-1"
                >{$t.auth.name}</label
            >
            <input
                bind:value={name}
                required
                autocomplete="name"
                class="w-full px-4 py-3 rounded-xl border {errors.name
                    ? 'border-red-400'
                    : 'border-(--border)'} bg-(--bg-card) text-(--fg) text-sm outline-none focus:border-[#E63329] transition-colors"
                placeholder="Your full name"
            />
            {#if errors.name}<p class="text-red-500 text-xs mt-1">
                    {errors.name}
                </p>{/if}
        </div>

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
                class="w-full px-4 py-3 rounded-xl border {errors.email
                    ? 'border-red-400'
                    : 'border-(--border)'} bg-(--bg-card) text-(--fg) text-sm outline-none focus:border-[#E63329] transition-colors"
                placeholder="you@example.com"
            />
            {#if errors.email}<p class="text-red-500 text-xs mt-1">
                    {errors.email}
                </p>{/if}
        </div>

        <div>
            <label
                for="password"
                class="block text-sm font-medium text-(--fg) mb-1"
                >{$t.auth.password}</label
            >
            <div class="relative">
                <input
                    bind:value={password}
                    type={showPass ? "text" : "password"}
                    required
                    class="w-full px-4 py-3 pr-12 rounded-xl border {errors.password
                        ? 'border-red-400'
                        : 'border-(--border)'} bg-(--bg-card) text-(--fg) text-sm outline-none focus:border-[#E63329] transition-colors"
                    placeholder="Min 6 characters"
                />
                <button
                    aria-label="Toggle password visibility"
                    type="button"
                    onclick={() => (showPass = !showPass)}
                    class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                >
                    <svg
                        class="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        ><path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="2"
                            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        /><path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="2"
                            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                        /></svg
                    >
                </button>
            </div>
            {#if errors.password}<p class="text-red-500 text-xs mt-1">
                    {errors.password}
                </p>{/if}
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
                class="w-full px-4 py-3 rounded-xl border {errors.confirm
                    ? 'border-red-400'
                    : 'border-(--border)'} bg-(--bg-card) text-(--fg) text-sm outline-none focus:border-[#E63329] transition-colors"
                placeholder="Repeat password"
            />
            {#if errors.confirm}<p class="text-red-500 text-xs mt-1">
                    {errors.confirm}
                </p>{/if}
        </div>

        <label for="agree" class="flex items-start gap-3 cursor-pointer">
            <input
                id="agree"
                type="checkbox"
                bind:checked={agree}
                class="mt-0.5 w-4 h-4 accent-[#E63329]"
            />
            <span class="text-xs text-gray-500">
                {$t.auth.agree}
                <a href="/" class="text-[#E63329] hover:underline"
                    >{$t.auth.terms}</a
                >
                {$t.auth.and}
                <a href="/" class="text-[#E63329] hover:underline"
                    >{$t.auth.privacy}</a
                >
            </span>
        </label>
        {#if errors.agree}<p class="text-red-500 text-xs -mt-2">
                {errors.agree}
            </p>{/if}

        <button
            type="submit"
            disabled={loading}
            class="w-full py-3 bg-[#E63329] hover:bg-[#c5261d] disabled:opacity-60 text-white font-semibold rounded-xl transition-all hover:scale-[1.02] flex items-center justify-center gap-2"
        >
            {#if loading}<div
                    class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"
                ></div>{/if}
            {$t.auth.signup}
        </button>
    </form>

    <div class="relative my-6">
        <div class="absolute inset-0 flex items-center">
            <div class="w-full border-t border-(--border)"></div>
        </div>
        <div class="relative flex justify-center">
            <span class="px-3 bg-(--bg) text-gray-400 text-xs"
                >{$t.auth.orContinue}</span
            >
        </div>
    </div>

    <button
        aria-label="Sign up with Google"
        class="w-full py-3 border border-(--border) rounded-xl text-(--fg) text-sm font-medium hover:bg-(--bg-card) transition-colors flex items-center justify-center gap-3"
    >
        <svg class="w-5 h-5" viewBox="0 0 24 24"
            ><path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            /><path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            /><path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            /><path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            /></svg
        >
        {$t.auth.google}
    </button>

    <p class="text-center text-sm text-gray-500 mt-6">
        {$t.auth.hasAccount}
        <a
            href="/auth/signin"
            class="text-[#E63329] font-semibold hover:underline ml-1"
            >{$t.auth.signin}</a
        >
    </p>
</div>
