<script>
  import { onMount } from "svelte";

  let temp = "—";
  let code = 0;
  const WCODE = {
    0: "Clear", 1: "Mainly clear", 2: "Partly cloudy", 3: "Overcast",
    45: "Fog", 48: "Rime fog", 51: "Light drizzle", 53: "Drizzle", 55: "Dense drizzle",
    61: "Light rain", 63: "Rain", 65: "Heavy rain", 71: "Light snow", 73: "Snow", 75: "Heavy snow",
    80: "Showers", 81: "Showers", 82: "Violent showers", 95: "Thunderstorm",
  };

  onMount(async () => {
    try {
      const r = await fetch(
        "https://api.open-meteo.com/v1/forecast?latitude=45.42&longitude=-75.69&current_weather=true"
      );
      const j = await r.json();
      temp = String(Math.round(j.current_weather.temperature));
      code = j.current_weather.weathercode;
    } catch {
      temp = "—";
    }
  });
</script>

<div class="card-base flex items-center justify-between p-4">
  <div>
    <div class="text-[1.75rem] font-semibold leading-none text-black/85 dark:text-white/90">
      {temp}°C
    </div>
    <div class="mt-1.5 text-xs text-black/55 dark:text-white/55">
      Ottawa · {WCODE[code] ?? "—"}
    </div>
  </div>
  <div
    class="grid size-10 place-items-center rounded-full bg-[color-mix(in_oklab,var(--accent)_16%,transparent)] text-[color:var(--accent)]"
    aria-hidden="true"
  >
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  </div>
</div>
