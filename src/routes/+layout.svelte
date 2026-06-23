<script lang="ts">
    import "../app.css";
    import Navbar from "$lib/components/layout/Navbar.svelte";
    import Footer from "$lib/components/layout/Footer.svelte";
    import Toast from "$lib/components/ui/Toast.svelte";
    import { themeStore } from "$lib/stores/theme";
    import { auth } from "$lib/stores/auth";
    import { i18n } from "$lib/i18n/index";
    import { onMount } from "svelte";
    import { page } from "$app/stores";

    let { children } = $props();

    onMount(() => {
        themeStore.init();
        auth.init();
        i18n.initLocale();
    });

    let isAuthPage = $derived($page.url.pathname.includes("/auth/"));
</script>

<svelte:head>
    <title>Eato – Passion for Flavor, Excellence in Every Dish</title>
    <meta
        name="description"
        content="Experience the finest culinary journey at Eato. Book your table today."
    />
    <meta property="og:title" content="Eato Restaurant" />
    <meta property="og:type" content="website" />
    <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

{#if isAuthPage}
    {@render children()}
{:else}
    <div class="min-h-screen flex flex-col">
        <Navbar />
        <main class="flex-1 pt-16">
            {@render children()}
        </main>
        <Footer />
    </div>
{/if}

<Toast />
