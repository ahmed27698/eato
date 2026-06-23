<script lang="ts">
    import HeroSection from "$lib/components/sections/HeroSection.svelte";
    import FAQSection from "$lib/components/sections/FAQSection.svelte";
    import ReviewsSection from "$lib/components/sections/ReviewsSection.svelte";
    import { i18n } from "$lib/i18n/index";
    import { toast } from "$lib/stores/toast";
    const { t } = i18n;

    let form = $state({
        fullName: "Darlene Robertson",
        email: "Darlenerobertson@gmail.com",
        guests: "4 Person",
        time: "11:00 PM",
        date: "",
        special: "Dietary Restrictions",
        notes: "",
        confirm: false,
    });
    let submitting = $state(false);
    let selectedDate = $state(25);
    let currentMonth = $state({ year: 2025, month: 1 }); // February

    const monthNames = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
    ];

    function getDaysInMonth(year: number, month: number) {
        return new Date(year, month + 1, 0).getDate();
    }
    function getFirstDay(year: number, month: number) {
        return new Date(year, month, 1).getDay();
    }

    let calendarDays = $derived(() => {
        const days: (number | null)[] = [];
        const firstDay = getFirstDay(currentMonth.year, currentMonth.month);
        const total = getDaysInMonth(currentMonth.year, currentMonth.month);
        for (let i = 0; i < firstDay; i++) days.push(null);
        for (let d = 1; d <= total; d++) days.push(d);
        return days;
    });

    function prevMonth() {
        if (currentMonth.month === 0) {
            currentMonth = { year: currentMonth.year - 1, month: 11 };
        } else {
            currentMonth = { ...currentMonth, month: currentMonth.month - 1 };
        }
    }
    function nextMonth() {
        if (currentMonth.month === 11) {
            currentMonth = { year: currentMonth.year + 1, month: 0 };
        } else {
            currentMonth = { ...currentMonth, month: currentMonth.month + 1 };
        }
    }

    async function submit(e: Event) {
        e.preventDefault();
        if (!form.confirm) {
            toast.warning("Please confirm reservation policies.");
            return;
        }
        submitting = true;
        await new Promise((r) => setTimeout(r, 1000));
        toast.success("Reservation confirmed! See you soon.");
        submitting = false;
    }
</script>

<svelte:head><title>Book Reservation – Eato</title></svelte:head>

<HeroSection title={$t.reservation.title} subtitle={$t.reservation.sub} />

<!-- Reservation form -->
<section class="py-20 bg-(--bg)">
    <div class="max-w-4xl mx-auto px-6">
        <div class="text-center mb-10">
            <h2 class="text-2xl font-bold text-(--fg)">
                {$t.reservation.secureTitle}
            </h2>
            <p class="text-gray-500 text-sm mt-2">{$t.reservation.secureSub}</p>
        </div>

        <form
            onsubmit={submit}
            class="bg-(--bg-card) rounded-3xl p-8 shadow-xl space-y-6"
        >
            <!-- Row 1 -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                    <label
                        for="fullName"
                        class="block text-sm font-medium text-(--fg) mb-1"
                        >{$t.reservation.fullName}</label
                    >
                    <input
                        bind:value={form.fullName}
                        required
                        class="w-full px-4 py-3 rounded-xl border border-(--border) bg-(--bg) text-(--fg) text-sm outline-none focus:border-primary transition-colors"
                    />
                </div>
                <div>
                    <label
                        for="email"
                        class="block text-sm font-medium text-(--fg) mb-1"
                        >{$t.reservation.emailAddress}</label
                    >
                    <input
                        bind:value={form.email}
                        type="email"
                        required
                        class="w-full px-4 py-3 rounded-xl border border-(--border) bg-(--bg) text-(--fg) text-sm outline-none focus:border-primary transition-colors"
                    />
                </div>
            </div>

            <!-- Row 2 -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                    <label
                        for="guests"
                        class="block text-sm font-medium text-(--fg) mb-1"
                        >{$t.reservation.guests}</label
                    >
                    <select
                        bind:value={form.guests}
                        class="w-full px-4 py-3 rounded-xl border border-(--border) bg-(--bg) text-(--fg) text-sm outline-none focus:border-primary transition-colors"
                    >
                        {#each ["1 Person", "2 Person", "3 Person", "4 Person", "5 Person", "6+ Person"] as o}
                            <option>{o}</option>
                        {/each}
                    </select>
                </div>
                <div>
                    <label
                        for="time"
                        class="block text-sm font-medium text-(--fg) mb-1"
                        >{$t.reservation.time}</label
                    >
                    <select
                        bind:value={form.time}
                        class="w-full px-4 py-3 rounded-xl border border-(--border) bg-(--bg) text-(--fg) text-sm outline-none focus:border-primary transition-colors"
                    >
                        {#each ["11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "6:00 PM", "7:00 PM", "8:00 PM", "9:00 PM", "10:00 PM", "11:00 PM"] as o}
                            <option>{o}</option>
                        {/each}
                    </select>
                </div>
            </div>

            <!-- Calendar + Special -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <!-- Calendar -->
                <div>
                    <label
                        for="date"
                        class="block text-sm font-medium text-(--fg) mb-1"
                        >{$t.reservation.date}</label
                    >
                    <div
                        class="border border-(--border) rounded-xl overflow-hidden bg-(--bg)"
                    >
                        <div
                            class="flex items-center justify-between px-4 py-3 bg-primary text-white"
                        >
                            <button
                                type="button"
                                onclick={prevMonth}
                                class="hover:opacity-80 transition-opacity"
                                >◀</button
                            >
                            <span class="font-semibold text-sm"
                                >{monthNames[currentMonth.month]}
                                {currentMonth.year}</span
                            >
                            <button
                                type="button"
                                onclick={nextMonth}
                                class="hover:opacity-80 transition-opacity"
                                >▶</button
                            >
                        </div>
                        <div class="p-3">
                            <div class="grid grid-cols-7 mb-2">
                                {#each ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"] as d}
                                    <div
                                        class="text-center text-xs text-gray-400 py-1"
                                    >
                                        {d}
                                    </div>
                                {/each}
                            </div>
                            <div class="grid grid-cols-7 gap-1">
                                {#each calendarDays() as day}
                                    {#if day === null}
                                        <div></div>
                                    {:else}
                                        <button
                                            type="button"
                                            onclick={() => (selectedDate = day)}
                                            class="aspect-square rounded-full text-xs flex items-center justify-center transition-all
                             {selectedDate === day
                                                ? 'bg-primary text-white font-bold'
                                                : 'hover:bg-primary/10 text-(--fg)'}"
                                        >
                                            {day}
                                        </button>
                                    {/if}
                                {/each}
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Special + Notes -->
                <div class="space-y-4">
                    <div>
                        <label
                            for="special"
                            class="block text-sm font-medium text-(--fg) mb-1"
                            >{$t.reservation.special}</label
                        >
                        <select
                            id="special"
                            bind:value={form.special}
                            class="w-full px-4 py-3 rounded-xl border border-(--border) bg-(--bg) text-(--fg) text-sm outline-none focus:border-primary transition-colors"
                        >
                            <option>Dietary Restrictions</option>
                            <option>Birthday Celebration</option>
                            <option>Anniversary</option>
                            <option>Corporate Event</option>
                            <option>No Special Requests</option>
                        </select>
                    </div>
                    <div>
                        <label
                            for="notes"
                            class="block text-sm font-medium text-(--fg) mb-1"
                            >{$t.reservation.notes}</label
                        >
                        <textarea
                            bind:value={form.notes}
                            rows="5"
                            placeholder="Any other comments or requests"
                            class="w-full px-4 py-3 rounded-xl border border-(--border) bg-(--bg) text-(--fg) text-sm outline-none focus:border-primary transition-colors resize-none"
                        ></textarea>
                    </div>
                </div>
            </div>

            <!-- Confirm -->
            <label class="flex items-center gap-3 cursor-pointer">
                <input
                    type="checkbox"
                    bind:checked={form.confirm}
                    class="w-4 h-4 accent-primary"
                />
                <span class="text-sm text-gray-500"
                    >{$t.reservation.confirm}</span
                >
            </label>

            <div class="flex justify-center">
                <button
                    type="submit"
                    disabled={submitting}
                    class="px-10 py-3 bg-secondary hover:bg-[#e6941a] disabled:opacity-60 text-white font-semibold rounded-xl transition-all hover:scale-105 flex items-center gap-2"
                >
                    {#if submitting}<div
                            class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"
                        ></div>{/if}
                    {$t.reservation.submit}
                </button>
            </div>
        </form>
    </div>
</section>

<!-- Events CTA -->
<section class="py-16 bg-primary">
    <div class="max-w-7xl mx-auto px-6">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div class="text-white">
                <span
                    class="inline-block px-3 py-1 bg-white/20 rounded-full text-xs font-semibold mb-4"
                    >Events & Private Dining</span
                >
                <h2 class="text-2xl font-bold mb-4">
                    Join us in celebrating life's special moments with
                    exceptional food and unforgettable experiences together!
                </h2>
                <p class="text-white/80 text-sm mb-6">
                    Whether it's a birthday, anniversary, corporate gathering,
                    or any special occasion, our restaurant offers the perfect
                    setting for your event.
                </p>
                <a
                    href="/events"
                    class="inline-flex items-center gap-2 px-6 py-3 bg-secondary text-white font-semibold rounded-xl hover:bg-[#e6941a] transition-colors"
                    >See More</a
                >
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

<FAQSection />
<ReviewsSection />
