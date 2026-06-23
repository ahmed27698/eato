<script lang="ts">
    import { page } from "$app/stores";
    import { goto } from "$app/navigation";
    import { i18n } from "$lib/i18n/index";
    import { themeStore } from "$lib/stores/theme";
    import { auth } from "$lib/stores/auth";
    import { onMount } from "svelte";

    const { t, locale, setLocale } = i18n;
    const { theme, apply } = themeStore;

    let menuOpen = false;
    let scrolled = false;

    onMount(() => {
        const handler = () => {
            scrolled = window.scrollY > 20;
        };
        window.addEventListener("scroll", handler);
        return () => window.removeEventListener("scroll", handler);
    });

    const navLinks = [
        { href: "/", key: "home" },
        { href: "/menu", key: "menu" },
        { href: "/about", key: "about" },
        { href: "/contact-us", key: "contact" },
    ];

    function toggleLocale() {
        setLocale($locale === "en" ? "ar" : "en");
    }
    function toggleTheme() {
        apply($theme === "dark" ? "light" : "dark");
    }
    function isActive(href: string) {
        if (href === "/") return $page.url.pathname === "/";
        return $page.url.pathname.startsWith(href);
    }
</script>

<nav
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-300 {scrolled
        ? 'bg-(--bg) shadow-lg'
        : 'bg-transparent'}"
>
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16">
            <!-- Logo -->
            <a href="/" class="flex items-center gap-2 font-bold text-xl">
                <div
                    class="w-8 h-8 bg-secondary rounded-full flex items-center justify-center"
                >
                    <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M10.5858 15.5356L5.56066 20.5608C4.97487 21.1465 4.02513 21.1465 3.43934 20.5608V20.5608C2.85355 19.975 2.85355 19.0252 3.43934 18.4394L8.46447 13.4143"
                            stroke="#C31E26"
                            stroke-width="1.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                        />
                        <path
                            d="M17.3015 3L12.6136 7.68782C11.8326 8.46889 11.8326 9.73518 12.6136 10.5163L13.3207 11.2233C13.6958 11.5984 14.2045 11.8091 14.7349 11.8091C15.2654 11.8091 15.7741 11.5984 16.1491 11.2233L20.837 6.53552"
                            stroke="#C31E26"
                            stroke-width="1.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                        />
                        <path
                            fill-rule="evenodd"
                            clip-rule="evenodd"
                            d="M13.8179 15.9395L15.9392 13.8181L20.5605 18.4395C21.1463 19.0252 21.1463 19.975 20.5605 20.5608V20.5608C19.9747 21.1466 19.025 21.1466 18.4392 20.5608L13.8179 15.9395Z"
                            stroke="#C31E26"
                            stroke-width="1.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                        />
                        <path
                            d="M16.2271 7.60992L19.0691 4.76782"
                            stroke="#C31E26"
                            stroke-width="1.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                        />
                        <path
                            d="M15.0889 12.9836L15.9396 13.818L12.7576 17C12.6638 17.0937 12.5367 17.1464 12.404 17.1464C12.2714 17.1464 12.1443 17.0937 12.0505 17L8.40439 13.3539C5.15749 10.107 4.10464 5.89557 6.05278 3.94743H6.06902L6.05441 3.9458L15.9331 13.8245"
                            stroke="#C31E26"
                            stroke-width="1.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                        />
                        <path
                            d="M17.995 9.37757L14.4595 5.84204"
                            stroke="#C31E26"
                            stroke-width="1.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                        />
                    </svg>
                </div>
                <span class="text-(--fg)">EATO</span>
            </a>

            <!-- Desktop links -->
            <div class="hidden md:flex items-center gap-8">
                {#each navLinks as link}
                    <a
                        href={link.href}
                        class="text-sm font-medium transition-colors duration-200 hover:text-primary
                    {isActive(link.href) ? 'text-primary' : 'text-(--fg)'}"
                    >
                        {$t.nav[link.key as keyof typeof $t.nav]}
                    </a>
                {/each}
            </div>

            <!-- Actions -->
            <div class="flex items-center gap-3">
                <!-- Theme toggle -->
                <button
                    onclick={toggleTheme}
                    class="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                    aria-label="Toggle theme"
                >
                    {#if $theme === "dark"}
                        <svg
                            class="w-4 h-4 text-(--fg)"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                            ><path
                                d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58a.996.996 0 00-1.41 0 .996.996 0 000 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41L5.99 4.58zm12.37 12.37a.996.996 0 00-1.41 0 .996.996 0 000 1.41l1.06 1.06c.39.39 1.03.39 1.41 0a.996.996 0 000-1.41l-1.06-1.06zm1.06-12.37l-1.06 1.06a.996.996 0 000 1.41c.39.39 1.03.39 1.41 0l1.06-1.06a.996.996 0 000-1.41-.996.996 0 00-1.41 0zM7.05 18.36l-1.06 1.06a.996.996 0 000 1.41c.39.39 1.03.39 1.41 0l1.06-1.06a.996.996 0 000-1.41-.996.996 0 00-1.41 0z"
                            /></svg
                        >
                    {:else}
                        <svg
                            class="w-4 h-4 text-(--fg)"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                            ><path
                                d="M12 3a9 9 0 109 9c0-.46-.04-.92-.1-1.36a5.389 5.389 0 01-4.4 2.26 5.403 5.403 0 01-3.14-9.8c-.44-.06-.9-.1-1.36-.1z"
                            /></svg
                        >
                    {/if}
                </button>

                <!-- Language toggle -->
                <button
                    onclick={toggleLocale}
                    class="px-3 py-1 text-xs font-semibold rounded-full border border-current text-(--fg) hover:bg-primary hover:text-white hover:border-primary transition-all"
                >
                    {$locale === "en" ? "ع" : "EN"}
                </button>

                {#if $auth?.user}
                    <span class="hidden sm:block text-sm text-(--fg)"
                        >Hi, {$auth.user.name}</span
                    >
                    <button
                        onclick={() => auth.signout()}
                        class="hidden sm:block text-sm text-red-500 hover:underline"
                        >Sign out</button
                    >
                {:else}
                    <a
                        href="/auth/signin"
                        class="hidden sm:block text-sm font-medium text-(--fg) hover:text-primary transition-colors"
                        >{$t.nav.signin}</a
                    >
                {/if}

                <a
                    href="/reservation"
                    class="hidden sm:flex items-center px-4 py-2 bg-secondary text-white text-sm font-semibold rounded-lg hover:bg-[#e6941a] transition-colors"
                >
                    {$t.nav.reservation}
                </a>

                <!-- Hamburger -->
                <button
                    onclick={() => (menuOpen = !menuOpen)}
                    class="md:hidden p-2"
                    aria-label="Menu"
                >
                    <svg
                        class="w-5 h-5 text-(--fg)"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        {#if menuOpen}
                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-width="2"
                                d="M6 18L18 6M6 6l12 12"
                            />
                        {:else}
                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-width="2"
                                d="M4 6h16M4 12h16M4 18h16"
                            />
                        {/if}
                    </svg>
                </button>
            </div>
        </div>
    </div>

    <!-- Mobile menu -->
    {#if menuOpen}
        <div
            class="md:hidden bg-(--bg) border-t border-(--border) shadow-lg animate-fade-in"
        >
            {#each navLinks as link}
                <a
                    href={link.href}
                    onclick={() => (menuOpen = false)}
                    class="block px-6 py-3 text-sm font-medium border-b border-(--border) hover:bg-primary hover:text-white transition-colors
                  {isActive(link.href) ? 'text-primary' : 'text-(--fg)'}"
                >
                    {$t.nav[link.key as keyof typeof $t.nav]}
                </a>
            {/each}
            <div class="px-6 py-3 flex gap-3">
                <a
                    href="/reservation"
                    onclick={() => (menuOpen = false)}
                    class="flex-1 text-center py-2 bg-secondary text-white text-sm font-semibold rounded-lg"
                    >{$t.nav.reservation}</a
                >
            </div>
        </div>
    {/if}
</nav>
