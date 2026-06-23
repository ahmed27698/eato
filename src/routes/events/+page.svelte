<script lang="ts">
    import HeroSection from "$lib/components/sections/HeroSection.svelte";
    import FAQSection from "$lib/components/sections/FAQSection.svelte";
    import ReviewsSection from "$lib/components/sections/ReviewsSection.svelte";
    import { i18n } from "$lib/i18n/index";
    import { toast } from "$lib/stores/toast";
    const { t } = i18n;

    let openFeature = $state<number>(1);
    let form = $state({ firstName: "", lastName: "", email: "", message: "" });
    let sending = $state(false);

    const features = [
        {
            key: "catering",
            desc: "Our culinary team creates customized menus that perfectly match your event theme and dietary preferences.",
        },
        {
            key: "venues",
            desc: "We have a variety of stunning venues to accommodate events of all sizes, ensuring a memorable backdrop for your celebration.",
        },
        {
            key: "planning",
            desc: "Our dedicated event planners handle every detail, from the initial concept to the final execution.",
        },
        {
            key: "personal",
            desc: "Every event is unique, and we tailor our services to match your vision and expectations.",
        },
        {
            key: "packages",
            desc: "Choose from our comprehensive event packages designed to suit every budget and occasion.",
        },
        {
            key: "moments",
            desc: "We capture and preserve the most precious moments of your event.",
        },
    ];

    const testimonials = [
        {
            name: "Kathryn Murphy",
            role: "President of Sales",
            stars: 5,
            text: '"Our wedding at Eato was absolutely magical! From the moment we arrived, the stunning venue took our breath away. The attention to detail was remarkable, and the staff was highly attentive, ensuring everything ran smoothly."',
        },
        {
            name: "Jerome Bell",
            role: "Dog Trainer",
            stars: 5,
            text: '"Our wedding at Eato was absolutely magical! The stunning venue, exquisite food, and attentive staff made our day unforgettable."',
        },
        {
            name: "Jerome Bell",
            role: "Dog Trainer",
            stars: 5,
            text: '"Our wedding at Eato was absolutely magical! The stunning venue, exquisite food, and attentive staff made our day unforgettable."',
        },
    ];

    async function submitForm(e: Event) {
        e.preventDefault();
        sending = true;
        await new Promise((r) => setTimeout(r, 900));
        toast.success("Event inquiry sent! We will contact you shortly.");
        form = { firstName: "", lastName: "", email: "", message: "" };
        sending = false;
    }
</script>

<svelte:head><title>Events & Private Dining – Eato</title></svelte:head>

<HeroSection title={$t.events.title} subtitle={$t.events.sub} />

<!-- Features accordion -->
<section class="py-20 bg-[#F5A623]">
    <div class="max-w-7xl mx-auto px-6">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
                <h2 class="text-2xl font-bold text-dark mb-6">
                    {$t.events.featuresTitle}
                </h2>
                <p class="text-dark/70 text-sm mb-8">
                    Make your celebrations truly special with our customised
                    event packages.
                </p>
                <div class="space-y-3">
                    {#each features as feat, i}
                        <div class="rounded-xl overflow-hidden">
                            <button
                                onclick={() =>
                                    (openFeature = openFeature === i ? -1 : i)}
                                class="w-full flex items-center justify-between px-5 py-4 text-left font-medium text-sm transition-colors
                       {openFeature === i
                                    ? 'bg-[#E63329] text-white'
                                    : 'bg-white/60 text-dark hover:bg-white/80'}"
                            >
                                {$t.events.features[
                                    feat.key as keyof typeof $t.events.features
                                ]}
                                <span
                                    class="w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 ml-2
                             {openFeature === i
                                        ? 'border-white'
                                        : 'border-dark'}"
                                >
                                    <svg
                                        class="w-3 h-3 transition-transform {openFeature ===
                                        i
                                            ? 'rotate-45'
                                            : ''}"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            stroke-linecap="round"
                                            stroke-linejoin="round"
                                            stroke-width="2.5"
                                            d="M12 4v16m8-8H4"
                                        />
                                    </svg>
                                </span>
                            </button>
                            {#if openFeature === i}
                                <div
                                    class="px-5 py-3 bg-[#E63329] border-t border-white/20 animate-fade-in"
                                >
                                    <p class="text-white/90 text-sm">
                                        {feat.desc}
                                    </p>
                                </div>
                            {/if}
                        </div>
                    {/each}
                </div>
            </div>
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
        </div>
    </div>
</section>

<!-- Gallery -->
<section class="py-20 bg-(--bg)">
    <div class="max-w-7xl mx-auto px-6 text-center">
        <h2 class="text-2xl font-bold text-(--fg) mb-2">
            {$t.events.galleryTitle}
        </h2>
        <p class="text-gray-500 text-sm mb-10 max-w-lg mx-auto">
            {$t.events.gallerySub}
        </p>
        <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div
                class="col-span-2 md:col-span-1 row-span-2 rounded-2xl bg-gray-200 aspect-square flex items-center justify-center"
            >
                <svg
                    class="w-10 h-10 text-gray-400"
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
            {#each Array(4) as _}
                <div
                    class="rounded-2xl bg-gray-200 aspect-video flex items-center justify-center"
                >
                    <svg
                        class="w-8 h-8 text-gray-400"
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
            {/each}
        </div>
    </div>
</section>

<!-- Memories carousel -->
<section class="py-20 bg-(--bg-card)">
    <div class="max-w-7xl mx-auto px-6 text-center">
        <h2 class="text-2xl font-bold text-(--fg) mb-10">
            {$t.events.memoriesTitle}
        </h2>
        <div class="flex gap-4 overflow-x-auto pb-4 justify-center">
            {#each Array(5) as _, i}
                <div
                    class="shrink-0 w-48 h-56 rounded-2xl bg-gray-200 flex items-center justify-center transform {i %
                        2 ===
                    0
                        ? 'rotate-2'
                        : '-rotate-2'} hover:rotate-0 transition-transform cursor-pointer shadow-lg"
                >
                    <svg
                        class="w-8 h-8 text-gray-400"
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
            {/each}
        </div>
    </div>
</section>

<!-- Testimonials -->
<section class="py-20 bg-(--bg)">
    <div class="max-w-7xl mx-auto px-6 text-center">
        <h2 class="text-2xl font-bold text-(--fg) mb-2">
            {$t.events.testimonialTitle}
        </h2>
        <p class="text-gray-500 text-sm mb-3 max-w-lg mx-auto">
            {$t.events.testimonialSub}
        </p>
        <a
            href="/faq"
            class="inline-block px-6 py-2 bg-[#E63329] text-white text-sm font-semibold rounded-xl hover:bg-[#c5261d] transition-colors mb-10"
            >See More</a
        >
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {#each testimonials as review}
                <div
                    class="bg-(--bg-card) rounded-2xl p-6 text-left border border-(--border) hover:shadow-lg transition-shadow"
                >
                    <div class="flex mb-3">
                        {#each Array(review.stars) as _}
                            <svg
                                class="w-4 h-4 text-[#F5A623]"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                                ><path
                                    d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                                /></svg
                            >
                        {/each}
                    </div>
                    <p class="text-sm text-(--fg) leading-relaxed mb-4">
                        {review.text}
                    </p>
                    <div class="flex items-center gap-3">
                        <div
                            class="w-8 h-8 bg-[#E63329] rounded-full flex items-center justify-center text-white text-xs font-bold"
                        >
                            {review.name[0]}
                        </div>
                        <div>
                            <p class="text-xs font-semibold text-(--fg)">
                                {review.name}
                            </p>
                            <p class="text-xs text-gray-500">{review.role}</p>
                        </div>
                    </div>
                </div>
            {/each}
        </div>
    </div>
</section>

<!-- Case study video -->
<section class="py-20 bg-[#F5A623]">
    <div class="max-w-7xl mx-auto px-6">
        <div
            class="rounded-3xl overflow-hidden aspect-video bg-gray-200 flex items-center justify-center mb-8 relative group cursor-pointer"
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
            <div class="absolute inset-0 flex items-center justify-center">
                <div
                    class="w-14 h-14 bg-[#E63329] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-xl"
                >
                    <svg
                        class="w-5 h-5 text-white ml-1"
                        fill="currentColor"
                        viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg
                    >
                </div>
            </div>
        </div>
    </div>
</section>

<!-- Case study quote -->
<section class="py-16 bg-[#E63329]">
    <div class="max-w-4xl mx-auto px-6 text-center">
        <p
            class="text-white text-xl sm:text-2xl font-bold leading-relaxed mb-6"
        >
            {$t.events.caseTitle}
        </p>
        <p class="text-white font-semibold">{$t.events.caseAuthor}</p>
        <p class="text-white/70 text-sm">{$t.events.caseRole}</p>
    </div>
</section>

<!-- Event form -->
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
                <div class="absolute bottom-6 left-6 text-white">
                    <p class="text-xs font-semibold mb-1">
                        Elegant Anniversary Dinner
                    </p>
                    <p class="text-xs opacity-80">
                        Lorem ipsum dolor sit amet, consectetur
                    </p>
                    <a
                        href="/reservation"
                        class="inline-block mt-2 px-4 py-1 bg-[#E63329] text-white text-xs rounded-lg"
                        >See More</a
                    >
                </div>
            </div>
            <div>
                <h2 class="text-2xl font-bold text-(--fg) mb-2">
                    {$t.events.formTitle}
                </h2>
                <p class="text-gray-500 text-sm mb-6">{$t.events.formSub}</p>
                <form onsubmit={submitForm} class="space-y-4">
                    <div class="grid grid-cols-2 gap-4">
                        <div>
                            <label
                                for="firstName"
                                class="block text-xs font-medium text-(--fg) mb-1"
                                >First name</label
                            >
                            <input
                                bind:value={form.firstName}
                                required
                                placeholder="Tell us who you are"
                                class="w-full px-4 py-3 rounded-xl border border-(--border) bg-(--bg-card) text-(--fg) text-sm outline-none focus:border-[#E63329] transition-colors"
                            />
                        </div>
                        <div>
                            <label
                                for="lastName"
                                class="block text-xs font-medium text-(--fg) mb-1"
                                >Last name</label
                            >
                            <input
                                bind:value={form.lastName}
                                required
                                placeholder="Tell us who you are"
                                class="w-full px-4 py-3 rounded-xl border border-(--border) bg-(--bg-card) text-(--fg) text-sm outline-none focus:border-[#E63329] transition-colors"
                            />
                        </div>
                    </div>
                    <div>
                        <label
                            for="email"
                            class="block text-xs font-medium text-(--fg) mb-1"
                            >Email address</label
                        >
                        <input
                            bind:value={form.email}
                            type="email"
                            required
                            placeholder="Where can we reach you?"
                            class="w-full px-4 py-3 rounded-xl border border-(--border) bg-(--bg-card) text-(--fg) text-sm outline-none focus:border-[#E63329] transition-colors"
                        />
                    </div>
                    <div>
                        <label
                            for="message"
                            class="block text-xs font-medium text-(--fg) mb-1"
                            >How can we assist with your event inquiries?</label
                        >
                        <textarea
                            bind:value={form.message}
                            rows="5"
                            required
                            placeholder="Tell us your Specific Case"
                            class="w-full px-4 py-3 rounded-xl border border-(--border) bg-(--bg-card) text-(--fg) text-sm outline-none focus:border-[#E63329] transition-colors resize-none"
                        ></textarea>
                    </div>
                    <button
                        type="submit"
                        disabled={sending}
                        class="w-full py-3 bg-[#E63329] hover:bg-[#c5261d] disabled:opacity-60 text-white font-semibold rounded-xl transition-colors flex items-center justify-center gap-2"
                    >
                        {#if sending}<div
                                class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"
                            ></div>{/if}
                        Send to Us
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
