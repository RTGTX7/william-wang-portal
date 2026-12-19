<script>
  let now = new Date();
  setInterval(() => (now = new Date()), 1000);
  const time = now.toLocaleTimeString("en-CA", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  const date = now.toLocaleDateString("en-CA", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
</script>

<div class="card-base p-4">
  <div class="text-[1.75rem] font-semibold tabular-nums leading-none tracking-tight text-black/85 dark:text-white/90">
    {time}
  </div>
  <div class="mt-1.5 text-xs text-black/55 dark:text-white/55">{date} · Ottawa</div>
</div>
