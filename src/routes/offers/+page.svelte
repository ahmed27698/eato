<script lang="ts">
    import HeroSection from "$lib/components/sections/HeroSection.svelte";
    import FAQSection from "$lib/components/sections/FAQSection.svelte";
    import ReviewsSection from "$lib/components/sections/ReviewsSection.svelte";
    import { i18n } from "$lib/i18n/index";
    import { onMount } from "svelte";
    const { t } = i18n;

    // Countdown timer – target: 4 days from now
    let countdown = $state({ days: 4, hours: 0, minutes: 0, seconds: 0 });
    let targetTime = Date.now() + 4 * 86400000;

    onMount(() => {
        const interval = setInterval(() => {
            const diff = Math.max(0, targetTime - Date.now());
            countdown = {
                days: Math.floor(diff / 86400000),
                hours: Math.floor((diff % 86400000) / 3600000),
                minutes: Math.floor((diff % 3600000) / 60000),
                seconds: Math.floor((diff % 60000) / 1000),
            };
        }, 1000);
        return () => clearInterval(interval);
    });

    function pad(n: number) {
        return String(n).padStart(2, "0");
    }
</script>

<svelte:head><title>Special Offers & Loyalty – Eato</title></svelte:head>

<HeroSection title={$t.offers.title} />

<!-- First-time guest offer -->
<section class="py-0 bg-(--bg)">
    <div class="grid grid-cols-1 lg:grid-cols-2 min-h-105">
        <!-- Left image -->
        <div class="bg-gray-200 flex items-center justify-center min-h-70">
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
        <!-- Right content -->
        <div class="bg-[#111] flex flex-col justify-center px-8 py-12">
            <h2 class="text-2xl sm:text-3xl font-bold text-white mb-4">
                {$t.offers.firstGuestTitle}
            </h2>
            <p class="text-gray-400 text-sm leading-relaxed mb-8">
                {$t.offers.firstGuestSub}
            </p>
            <div class="grid grid-cols-2 gap-4 mb-8">
                {#each [{ icon: "🎁", title: $t.offers.discount, desc: $t.offers.discountSub }, { icon: "⭐", title: $t.offers.signature, desc: $t.offers.signatureSub }] as card}
                    <div
                        class="bg-[#222] rounded-2xl p-4 hover:bg-[#333] transition-colors"
                    >
                        <span class="text-2xl block mb-2">{card.icon}</span>
                        <h3 class="text-white font-semibold text-xs mb-1">
                            {card.title}
                        </h3>
                        <p class="text-gray-400 text-xs leading-relaxed">
                            {card.desc}
                        </p>
                    </div>
                {/each}
            </div>
            <a
                href="/reservation"
                class="inline-flex items-center gap-2 px-6 py-3 bg-secondary text-white font-semibold rounded-xl hover:bg-[#e6941a] transition-colors w-fit"
            >
                Book Reservation
            </a>
        </div>
    </div>
</section>

<!-- Events CTA strip -->
<section class="py-12 bg-primary">
    <div
        class="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center"
    >
        <div class="text-white">
            <span
                class="inline-block px-3 py-1 bg-white/20 rounded-full text-xs font-semibold mb-4"
                >{$t.offers.eventLabel}</span
            >
            <p class="text-lg font-medium">
                Join us in celebrating life's special moments with exceptional
                food and unforgettable experiences.
            </p>
        </div>
        <div class="flex justify-start lg:justify-end">
            <a
                href="/events"
                class="px-6 py-3 bg-white text-primary font-semibold rounded-xl hover:bg-gray-100 transition-colors"
                >See More</a
            >
        </div>
    </div>
</section>

<!-- Countdown -->
<section class="py-20 bg-[#111]">
    <div class="max-w-7xl mx-auto px-6">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div class="text-white">
                <h2 class="text-2xl sm:text-3xl font-bold mb-4">
                    {$t.offers.countdownTitle}
                </h2>
                <p class="text-gray-400 text-sm leading-relaxed mb-8">
                    {$t.offers.countdownSub}
                </p>
                <p class="text-white font-semibold text-sm mb-4">
                    {$t.offers.signupLabel}
                </p>

                <!-- Timer -->
                <div class="flex gap-4 mb-8">
                    {#each [{ label: "Days", val: pad(countdown.days) }, { label: "Hours", val: pad(countdown.hours) }, { label: "Minute", val: pad(countdown.minutes) }] as seg}
                        <div class="text-center">
                            <div
                                class="w-14 h-14 bg-secondary rounded-xl flex items-center justify-center text-white font-bold text-xl tabular-nums"
                            >
                                {seg.val}
                            </div>
                            <p class="text-gray-400 text-xs mt-1">
                                {seg.label}
                            </p>
                        </div>
                    {/each}
                </div>

                <a
                    href="/auth/signup"
                    class="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white font-semibold rounded-xl hover:bg-[#c5261d] transition-colors"
                >
                    Sign up now
                </a>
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

<FAQSection />
<ReviewsSection />
