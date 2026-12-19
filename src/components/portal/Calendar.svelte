<script>
  let now = new Date();
  const y = now.getFullYear();
  const m = now.getMonth();
  const first = new Date(y, m, 1);
  const days = new Date(y, m + 1, 0).getDate();
  const lead = first.getDay();
  const cells = [
    ...Array.from({ length: lead }, () => null),
    ...Array.from({ length: days }, (_, i) => i + 1),
  ];
  const monthName = now.toLocaleDateString("en-CA", { month: "long", year: "numeric" });
</script>

<div class="card-base p-4">
  <div class="mb-2 text-xs font-semibold uppercase tracking-wider text-black/50 dark:text-white/50">
    {monthName}
  </div>
  <div class="grid grid-cols-7 gap-1 text-center text-[0.65rem] text-black/40 dark:text-white/40">
    {#each ["S", "M", "T", "W", "T", "F", "S"] as d, i}
      <div key={i}>{d}</div>
    {/each}
  </div>
  <div class="mt-1 grid grid-cols-7 gap-1 text-center text-xs">
    {#each cells as c, i}
      <div
        key={i}
        class="grid aspect-square place-items-center rounded-md {c === now.getDate()
          ? 'bg-[color:var(--accent)] font-semibold text-white'
          : c
            ? 'text-black/70 dark:text-white/75'
            : ''}"
      >
        {c ?? ""}
      </div>
    {/each}
  </div>
</div>
