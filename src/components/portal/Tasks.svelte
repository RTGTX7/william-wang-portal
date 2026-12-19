<script>
  import { onMount } from "svelte";

  const KEY = "portal-todos";
  let todos = [];
  let draft = "";

  onMount(() => {
    try {
      todos = JSON.parse(localStorage.getItem(KEY)) ?? [];
    } catch {
      todos = [];
    }
  });

  const persist = () => localStorage.setItem(KEY, JSON.stringify(todos));

  function add() {
    const t = draft.trim();
    if (!t) return;
    todos = [{ id: Date.now(), text: t, done: false }, ...todos];
    draft = "";
    persist();
  }
  function toggle(id) {
    todos = todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
    persist();
  }
  function remove(id) {
    todos = todos.filter((t) => t.id !== id);
    persist();
  }
</script>

<div class="card-base p-4">
  <div class="mb-2 text-xs font-semibold uppercase tracking-wider text-black/50 dark:text-white/50">
    Tasks
  </div>
  <div class="mb-3 flex gap-2">
    <input
      class="h-8 min-w-0 flex-1 rounded-lg border border-black/10 bg-white/50 px-2.5 text-sm text-black/80 outline-none focus:border-[color:var(--accent)] dark:border-white/10 dark:bg-white/5 dark:text-white/85"
      placeholder="Add a task…"
      bind:value={draft}
      on:keydown={(e) => e.key === "Enter" && add()}
    />
    <button
      class="h-8 rounded-lg bg-[color:var(--accent)] px-3 text-sm font-semibold text-white transition active:scale-95"
      on:click={add}
    >
      Add
    </button>
  </div>
  <ul class="flex flex-col gap-1.5">
    {#each todos as t (t.id)}
      <li class="group flex items-center gap-2 text-sm">
        <button
          class="grid size-4 shrink-0 place-items-center rounded-full border transition {t.done
            ? 'border-[color:var(--accent)] bg-[color:var(--accent)]'
            : 'border-black/25 dark:border-white/25'}"
          on:click={() => toggle(t.id)}
          aria-label="toggle"
        ></button>
        <span class="min-w-0 flex-1 truncate text-black/75 dark:text-white/80" class:line-through={t.done} class:opacity-50={t.done}>
          {t.text}
        </span>
        <button
          class="text-black/30 opacity-0 transition group-hover:opacity-100 hover:text-black/60 dark:text-white/30"
          on:click={() => remove(t.id)}
          aria-label="remove"
        >
          ×
        </button>
      </li>
    {:else}
      <li class="text-xs text-black/40 dark:text-white/40">Nothing yet — add one.</li>
    {/each}
  </ul>
</div>
