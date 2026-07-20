<script lang="ts">
    import HeroSection from "$lib/components/sections/HeroSection.svelte";
    import FAQSection from "$lib/components/sections/FAQSection.svelte";
    import ReviewsSection from "$lib/components/sections/ReviewsSection.svelte";
    import { i18n } from "$lib/i18n/index";
    const { t } = i18n;

    let activeTab = $state("Private Wedding");
    const tabs = [
        "Private Wedding",
        "Corporate Events",
        "Private Dining",
        "Birthday Celebration",
        "Holiday & Themed Events",
    ];

    const igPosts = [
        { user: "Peter Rivera", likes: 142, comments: 18 },
        { user: "Peter Rivera", likes: 98, comments: 12 },
        { user: "Peter Rivera", likes: 215, comments: 34 },
    ];
</script>

<svelte:head><title>Gallery – Eato</title></svelte:head>

<HeroSection title={$t.gallery.title} image="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=80" />

<!-- Moments gallery -->
<section class="py-20 bg-(--bg)">
    <div class="max-w-7xl mx-auto px-6">
        <div class="text-center mb-4">
            <h2 class="text-2xl sm:text-3xl font-bold text-(--fg)">
                {$t.gallery.momentsTitle}
            </h2>
            <p class="text-gray-500 text-sm mt-2 max-w-lg mx-auto">
                Explore gallery by categories highlighting beautiful events,
                intimate moments, and unforgettable experiences.
            </p>
        </div>

        <!-- Tabs -->
        <div class="flex gap-2 overflow-x-auto pb-2 justify-center mb-8">
            {#each tabs as tab}
                <button
                    onclick={() => (activeTab = tab)}
                    class="shrink-0 px-4 py-2 rounded-full text-xs font-semibold transition-all
                 {activeTab === tab
                        ? 'bg-[#E63329] text-white'
                        : 'bg-(--bg-card) text-(--fg) border border-(--border) hover:border-[#E63329]'}"
                >
                    {tab}
                </button>
            {/each}
        </div>

        <!-- Masonry grid -->
        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <!-- Large item -->
            <div
                class="col-span-2 row-span-2 rounded-2xl bg-gray-200 aspect-square flex items-center justify-center hover:scale-[1.02] transition-transform cursor-pointer overflow-hidden"
            >
                <img
                    src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=80"
                    alt="Restaurant moment"
                    class="w-full h-full object-cover"
                    loading="lazy"
                />
            </div>
            {#each [
                'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&q=80',
                'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80',
                'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&q=80',
                'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&q=80',
                'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=500&q=80',
                'https://images.unsplash.com/photo-1519741497674-611481863552?w=500&q=80'
            ] as src}
                <div
                    class="rounded-2xl bg-gray-200 aspect-square flex items-center justify-center hover:scale-[1.02] transition-transform cursor-pointer overflow-hidden"
                >
                    <img {src} alt="Restaurant moment" class="w-full h-full object-cover" loading="lazy" />
                </div>
            {/each}
        </div>
    </div>
</section>

<!-- Video tour -->
<section class="py-20 bg-[#111]">
    <div class="max-w-7xl mx-auto px-6 text-center">
        <h2 class="text-2xl sm:text-3xl font-bold text-white mb-2">
            {$t.gallery.videoTitle}
        </h2>
        <p class="text-gray-400 text-sm mb-10 max-w-lg mx-auto">
            Take a virtual tour of our stunning venue and discover everything we
            have to offer for your special occasion.
        </p>
        <div
            class="relative max-w-3xl mx-auto rounded-3xl overflow-hidden aspect-video bg-gray-800 flex items-center justify-center cursor-pointer group"
        >
            <img
                src="https://images.unsplash.com/photo-1552566626-52f8b828add9?w=1000&q=80"
                alt="Venue video tour"
                class="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
            />
            <!-- Play button -->
            <div class="absolute inset-0 flex items-center justify-center">
                <div
                    class="w-16 h-16 bg-[#E63329] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-2xl"
                >
                    <svg
                        class="w-6 h-6 text-white ml-1"
                        fill="currentColor"
                        viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg
                    >
                </div>
            </div>
        </div>
    </div>
</section>

<!-- Instagram feed -->
<section class="py-20 bg-(--bg)">
    <div class="max-w-7xl mx-auto px-6">
        <div class="flex items-center justify-between mb-8">
            <div>
                <h2 class="text-2xl font-bold text-(--fg)">
                    {$t.gallery.instagramTitle}
                </h2>
                <p class="text-gray-500 text-sm mt-1">
                    Follow us on Instagram for daily inspiration and
                    behind-the-scenes moments.
                </p>
            </div>
            <a
                href="https://instagram.com"
                target="_blank"
                class="hidden sm:flex items-center gap-2 px-4 py-2 bg-linear-to-r from-purple-600 to-pink-500 text-white text-sm font-semibold rounded-xl hover:opacity-90 transition-opacity"
            >
                Follow Us
            </a>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {#each igPosts as post, i}
                <div
                    class="bg-(--bg-card) rounded-2xl overflow-hidden border border-(--border) hover:shadow-lg transition-shadow"
                >
                    <div
                        class="flex items-center gap-3 p-4 border-b border-(--border)"
                    >
                        <div
                            class="w-8 h-8 bg-linear-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center"
                        >
                            <span class="text-white text-xs font-bold"
                                >{post.user[0]}</span
                            >
                        </div>
                        <span class="text-sm font-semibold text-(--fg)"
                            >{post.user}</span
                        >
                    </div>
                    <div
                        class="aspect-square bg-gray-200 flex items-center justify-center"
                    >
                        <img
                            src={[
                                'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&q=80',
                                'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&q=80',
                                'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500&q=80'
                            ][i % 3]}
                            alt="Instagram post by {post.user}"
                            class="w-full h-full object-cover"
                            loading="lazy"
                        />
                    </div>
                    <div class="p-4">
                        <div class="flex items-center gap-4 mb-2">
                            <button
                                class="flex items-center gap-1 text-xs text-gray-500 hover:text-[#E63329] transition-colors"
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
                                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                                    /></svg
                                >
                                {post.likes}
                            </button>
                            <button
                                class="flex items-center gap-1 text-xs text-gray-500 hover:text-blue-500 transition-colors"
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
                                        d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                                    /></svg
                                >
                                {post.comments}
                            </button>
                        </div>
                        <p class="text-xs text-gray-500 line-clamp-2">
                            Beautiful evening at Eato — our breathtaking venue
                            took our breath away...
                        </p>
                    </div>
                </div>
            {/each}
        </div>
    </div>
</section>

<FAQSection />
<ReviewsSection />
