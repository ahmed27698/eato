<script lang="ts">
    import { page } from "$app/stores";
</script>

<svelte:head><title>404 – Page Not Found – Eato</title></svelte:head>

<div
    class="min-h-screen bg-linear-to-br from-primary via-[#c5261d] to-[#a01f17] flex flex-col items-center justify-center relative overflow-hidden px-6"
>
    <!-- Decorative circles -->
    <div
        class="absolute top-0 right-0 w-96 h-96 rounded-full bg-white/5 -translate-y-1/2 translate-x-1/3 pointer-events-none"
    ></div>
    <div
        class="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-white/5 translate-y-1/2 -translate-x-1/4 pointer-events-none"
    ></div>

    <!-- Navbar minimal -->

    <!-- Main content -->
    <div class="text-center z-10 mt-16">
        <!-- Image placeholder -->
        <div
            class="w-72 h-52 sm:w-96 sm:h-64 bg-gray-200 rounded-3xl mx-auto mb-10 flex items-center justify-center shadow-2xl"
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

        <h1
            class="text-5xl sm:text-7xl font-bold text-white mb-4 animate-fade-in-up"
        >
            404 Page not found
        </h1>
        <p
            class="text-white/80 text-base sm:text-lg max-w-md mx-auto mb-10 leading-relaxed animate-fade-in-up"
            style="animation-delay:0.1s"
        >
            Oops! Looks like this page has vanished. Don't worry, though! You
            can go back to our homepage or use the search bar to find what
            you're looking for.
        </p>
        <a
            href="/"
            class="inline-flex items-center gap-2 px-8 py-3 bg-secondary text-white font-semibold rounded-xl hover:bg-[#e6941a] transition-all hover:scale-105 shadow-lg animate-fade-in-up"
            style="animation-delay:0.2s"
        >
            Back to Home
        </a>
    </div>
</div>
