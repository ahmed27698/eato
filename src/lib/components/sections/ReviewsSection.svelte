<script lang="ts">
    import { i18n } from "$lib/i18n/index";
    const { t } = i18n;
    let current = $state(0);
    const reviews = [
        { author: "Sarah Hamilton", text: $t.reviews.title },
        {
            author: "John Davis",
            text: '"An absolutely phenomenal experience from start to finish. The flavors were unlike anything we had tasted before."',
        },
        {
            author: "Maria Chen",
            text: '"The ambiance, the food, the service — everything was perfect. We will definitely be coming back!"',
        },
    ];
</script>

<section class="bg-[#1a1008] py-20 overflow-hidden">
    <div class="max-w-5xl mx-auto px-6 text-center">
        <div class="flex justify-center mb-6">
            <svg
                class="w-16 h-16 text-secondary/30"
                fill="currentColor"
                viewBox="0 0 24 24"
            >
                <path
                    d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"
                />
            </svg>
        </div>

        <p
            class="text-secondary font-bold text-xl sm:text-2xl lg:text-3xl uppercase tracking-wide leading-snug mb-2"
        >
            {reviews[current].text.split("!")[0]}!
        </p>
        <p
            class="text-white font-bold text-xl sm:text-2xl lg:text-3xl uppercase tracking-wide leading-snug mb-12"
        >
            {reviews[current].text.split("!").slice(1).join("!")}
        </p>

        <!-- Cards -->
        <div class="flex justify-center items-end gap-4 mb-6">
            {#each [-1, 0, 1] as offset}
                {@const idx =
                    (current + offset + reviews.length) % reviews.length}
                <div
                    class="transition-all duration-300 {offset === 0
                        ? 'z-10 scale-105'
                        : 'scale-90 opacity-50'}"
                >
                    <div
                        class="w-36 h-28 sm:w-44 sm:h-36 bg-gray-200 rounded-xl flex items-center justify-center shadow-lg overflow-hidden"
                    >
                        <img
                            src={[
                                'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&q=80',
                                'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80',
                                'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80'
                            ][idx % 3]}
                            alt="Dining moment"
                            class="w-full h-full object-cover"
                            loading="lazy"
                        />
                    </div>
                </div>
            {/each}
        </div>

        <p class="text-white font-semibold mb-6">{reviews[current].author}</p>

        <div class="flex justify-center gap-3">
            <button
                onclick={() =>
                    (current = (current - 1 + reviews.length) % reviews.length)}
                aria-label="Previous review"
                class="w-10 h-10 rounded-full border border-gray-600 text-white hover:bg-primary hover:border-primary transition-colors flex items-center justify-center"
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
            </button>
            <button
                onclick={() => (current = (current + 1) % reviews.length)}
                aria-label="Next review"
                class="w-10 h-10 rounded-full border border-gray-600 text-white hover:bg-primary hover:border-primary transition-colors flex items-center justify-center"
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
                        d="M9 5l7 7-7 7"
                    /></svg
                >
            </button>
        </div>
    </div>
</section>
