<script lang="ts">
    import HeroSection from "$lib/components/sections/HeroSection.svelte";
    import FAQSection from "$lib/components/sections/FAQSection.svelte";
    import ReviewsSection from "$lib/components/sections/ReviewsSection.svelte";
    import { i18n } from "$lib/i18n/index";
    import { toast } from "$lib/stores/toast";
    import Rectangle from "$lib/assets/Rectangle.png";
    const { t } = i18n;

    let form = $state({ firstName: "", lastName: "", email: "", message: "" });
    let sending = $state(false);

    async function submit(e: Event) {
        e.preventDefault();
        sending = true;
        await new Promise((r) => setTimeout(r, 1000));
        toast.success("Message sent! We will get back to you soon.");
        form = { firstName: "", lastName: "", email: "", message: "" };
        sending = false;
    }

    const cards = [
        {
            icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M7.496 3H16.505C18.987 3 21 5.012 21 7.496V16.505C21 18.987 18.988 21 16.504 21H7.496C5.013 21 3 18.988 3 16.504V7.496C3 5.013 5.012 3 7.496 3V3Z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M16.9487 6.71304C16.7627 6.71404 16.6117 6.86504 16.6117 7.05104C16.6117 7.23704 16.7637 7.38804 16.9497 7.38804C17.1357 7.38804 17.2867 7.23704 17.2867 7.05104C17.2877 6.86404 17.1357 6.71304 16.9487 6.71304" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M14.546 9.45444C15.9519 10.8603 15.9519 13.1397 14.546 14.5456C13.1401 15.9515 10.8607 15.9515 9.45481 14.5456C8.04892 13.1397 8.04892 10.8603 9.45481 9.45444C10.8607 8.04855 13.1401 8.04855 14.546 9.45444" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
            title: "instagram",
            detail: "@eatoRestaurant",
        },
        {
            icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12.1768 10.3232C12.2744 10.4209 12.2744 10.5791 12.1768 10.6768C12.0791 10.7744 11.9209 10.7744 11.8232 10.6768C11.7256 10.5791 11.7256 10.4209 11.8232 10.3232C11.9209 10.2256 12.0791 10.2256 12.1768 10.3232" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M16.1768 10.3232C16.2744 10.4209 16.2744 10.5791 16.1768 10.6768C16.0791 10.7744 15.9209 10.7744 15.8232 10.6768C15.7256 10.5791 15.7256 10.4209 15.8232 10.3232C15.9209 10.2256 16.0791 10.2256 16.1768 10.3232" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M8.17678 10.3232C8.27441 10.4209 8.27441 10.5791 8.17678 10.6768C8.07915 10.7744 7.92085 10.7744 7.82322 10.6768C7.72559 10.5791 7.72559 10.4209 7.82322 10.3232C7.92085 10.2256 8.07915 10.2256 8.17678 10.3232" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 21L8 17.001V17H5C3.895 17 3 16.105 3 15V5C3 3.895 3.895 3 5 3H19C20.105 3 21 3.895 21 5V15C21 16.105 20.105 17 19 17H16L12 20.999" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
            title: "chat",
            detail: "hi@eato.com",
        },
        {
            icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 13V13C10.343 13 9 11.657 9 10V10C9 8.343 10.343 7 12 7V7C13.657 7 15 8.343 15 10V10C15 11.657 13.657 13 12 13Z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path fill-rule="evenodd" clip-rule="evenodd" d="M12 21C12 21 5 15.25 5 10C5 6.134 8.134 3 12 3C15.866 3 19 6.134 19 10C19 15.25 12 21 12 21Z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
            title: "visit",
            detail: "3891 Ranchview Dr.",
        },
        {
            icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M18.9645 16.61L17.7915 15.437C17.2055 14.851 16.2555 14.851 15.6705 15.437L14.7485 16.359C14.5425 16.565 14.2305 16.634 13.9645 16.517C12.6285 15.932 11.3085 15.045 10.1315 13.868C8.95954 12.696 8.07554 11.382 7.48954 10.051C7.36754 9.77597 7.43854 9.45297 7.65154 9.23997L8.47754 8.41397C9.14854 7.74297 9.14854 6.79397 8.56254 6.20797L7.38954 5.03497C6.60854 4.25397 5.34254 4.25397 4.56154 5.03497L3.90954 5.68597C3.16854 6.42697 2.85954 7.49597 3.05954 8.55597C3.55354 11.169 5.07154 14.03 7.52054 16.479C9.96954 18.928 12.8305 20.446 15.4435 20.94C16.5035 21.14 17.5725 20.831 18.3135 20.09L18.9645 19.439C19.7455 18.658 19.7455 17.392 18.9645 16.61V16.61Z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M13 6.99097C14.031 6.97697 15.067 7.35897 15.854 8.14597" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M18.682 5.31799C17.113 3.74899 15.056 2.96399 13 2.96399" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M17.0085 11C17.0225 9.969 16.6405 8.933 15.8535 8.146" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M18.6816 5.31799C20.2506 6.88699 21.0356 8.94399 21.0356 11" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
            title: "call",
            detail: "+1 (555) 000-0000",
        },
    ];
</script>

<svelte:head><title>Contact Us – Eato</title></svelte:head>

<HeroSection title={$t.contact.title} subtitle={$t.contact.sub} />

<!-- Contact cards -->
<section class="py-20 bg-secondary">
    <div class="max-w-7xl mx-auto px-6">
        <div class="text-center mb-12">
            <h2 class="text-2xl font-bold text-dark mb-2">
                {$t.contact.formTitle}
            </h2>
            <p class="text-dark/70 text-sm">{$t.contact.formSub}</p>
        </div>
        <div
            class="rounded-2xl overflow-hidden aspect-video bg-gray-200 flex items-center justify-center mb-10 max-w-2xl mx-auto"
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
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {#each cards as card}
                <div
                    class="bg-secondary/80 rounded-2xl p-6 flex flex-col items-center justify-center border-black border hover:border-primary hover:bg-primary hover:text-white transition-all group cursor-pointer"
                >
                    <span
                        class="text-3xl block mb-3 p-3 bg-primary rounded-2xl group-hover:bg-secondary"
                        >{@html card.icon}</span
                    >
                    <h3
                        class="font-semibold text-sm mb-1 text-dark group-hover:text-white"
                    >
                        {$t.contact[card.title as keyof typeof $t.contact]}
                    </h3>
                    <p class="text-dark/70 group-hover:text-white/80 text-xs">
                        {card.detail}
                    </p>
                </div>
            {/each}
        </div>
    </div>
</section>

<!-- Map -->
<section class="py-20 bg-[#111]">
    <div class="max-w-7xl mx-auto px-6 text-center">
        <h2 class="text-2xl font-bold text-white mb-2">
            {$t.contact.mapTitle}
        </h2>
        <p class="text-gray-400 text-sm mb-8">{$t.contact.mapSub}</p>
        <div
            class="rounded-2xl overflow-hidden bg-gray-900 flex items-center justify-center group relative min-h-320px"
        >
            <div
                class="flex flex-col items-center justify-center text-center p-6"
            >
                <div
                    class="h-50 rounded-full bg-linear-to-br bg-gray-500/10 flex items-center justify-center mb-4 p-3 group-hover:scale-110 transition-transform duration-300"
                >
                    <img
                        src={Rectangle}
                        alt="Location"
                        class="w-full h-full object-contain"
                    />
                </div>

                <p class="text-gray-300 text-sm w-260px leading-relaxed mb-4">
                    3891 Ranchview Dr.<br />
                    Richardson, California 62639
                </p>

                <a
                    href="https://maps.google.com/?q=3891+Ranchview+Dr+Richardson+CA+62639"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white text-sm font-semibold rounded-xl hover:bg-primary/80 hover:shadow-lg hover:shadow-primary/30 transition-all duration-300"
                >
                    <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"
                            stroke="white"
                            stroke-width="1.5"
                        />
                        <circle
                            cx="12"
                            cy="9"
                            r="2.5"
                            stroke="white"
                            stroke-width="1.5"
                        />
                    </svg>
                    Open in Maps
                </a>
            </div>
        </div>
    </div>
</section>

<!-- Form -->
<section class="py-20 bg-(--bg)">
    <div class="max-w-7xl mx-auto px-6">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div
                class="rounded-2xl overflow-hidden aspect-4/3 bg-gray-200 flex items-center justify-center"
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
            <div>
                <h2 class="text-2xl font-bold text-(--fg) mb-2">
                    {$t.contact.formTitle}
                </h2>
                <p class="text-gray-500 text-sm mb-8">{$t.contact.formSub}</p>
                <form onsubmit={submit} class="space-y-4">
                    <!-- First + Last Name -->
                    <div class="grid grid-cols-2 gap-4">
                        <div>
                            <label
                                for="firstName"
                                class="block text-sm font-medium text-(--fg) mb-1"
                            >
                                {$t.contact.firstName}
                            </label>
                            <input
                                id="firstName"
                                bind:value={form.firstName}
                                required
                                autocomplete="given-name"
                                placeholder="Tell us who you are"
                                class="w-full px-4 py-3 rounded-xl border border-(--border) bg-(--bg-card) text-(--fg) text-sm outline-none focus:border-primary transition-colors"
                            />
                        </div>

                        <div>
                            <label
                                for="lastName"
                                class="block text-sm font-medium text-(--fg) mb-1"
                            >
                                {$t.contact.lastName}
                            </label>
                            <input
                                id="lastName"
                                bind:value={form.lastName}
                                required
                                autocomplete="family-name"
                                placeholder="Tell us your last name"
                                class="w-full px-4 py-3 rounded-xl border border-(--border) bg-(--bg-card) text-(--fg) text-sm outline-none focus:border-primary transition-colors"
                            />
                        </div>
                    </div>

                    <!-- Email -->
                    <div>
                        <label
                            for="email"
                            class="block text-sm font-medium text-(--fg) mb-1"
                        >
                            {$t.contact.email}
                        </label>
                        <input
                            id="email"
                            type="email"
                            bind:value={form.email}
                            required
                            autocomplete="email"
                            placeholder="Where can we reach you?"
                            class="w-full px-4 py-3 rounded-xl border border-(--border) bg-(--bg-card) text-(--fg) text-sm outline-none focus:border-primary transition-colors"
                        />
                    </div>

                    <!-- Message -->
                    <div>
                        <label
                            for="message"
                            class="block text-sm font-medium text-(--fg) mb-1"
                        >
                            {$t.contact.message}
                        </label>
                        <textarea
                            id="message"
                            bind:value={form.message}
                            required
                            rows="5"
                            placeholder="Tell us your specific case"
                            class="w-full px-4 py-3 rounded-xl border border-(--border) bg-(--bg-card) text-(--fg) text-sm outline-none focus:border-primary transition-colors resize-none"
                        ></textarea>
                    </div>

                    <!-- Submit -->
                    <button
                        type="submit"
                        disabled={sending}
                        class="w-full py-3 bg-primary hover:bg-[#c5261d] disabled:opacity-60 text-white font-semibold rounded-xl transition-colors flex items-center justify-center gap-2"
                    >
                        {#if sending}
                            <div
                                class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"
                            ></div>
                        {/if}

                        {sending ? $t.contact.sending : $t.contact.send}
                    </button>
                </form>
                <p class="text-center text-gray-500 text-xs mt-4">
                    © 2025 Eato, All right reserved
                </p>
            </div>
        </div>
    </div>
</section>

<FAQSection />
<ReviewsSection />
