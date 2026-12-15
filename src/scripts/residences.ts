// Facade navigator + filter chips over the real apartment list (no network, no fake data).
interface Unit { code: string; floor: number; beds: number; baths: number | null; outdoor: "terrace" | "balcony"; outdoorArea?: string; totalArea?: string; }
type Key = "project" | "beds" | "outdoor";

const WA = "https://wa.me/34638326447?text=";
const UNKNOWN = "уточнюйте";

export function initResidences(): void {
  const root = document.getElementById("residences");
  const dataEl = document.getElementById("ee-units");
  if (!root || !dataEl) return;
  const units = new Map<string, Unit>((JSON.parse(dataEl.textContent || "[]") as Unit[]).map((u) => [u.code, u]));
  const state: Record<Key, string> = { project: "all", beds: "all", outdoor: "all" };
  const cells = [...root.querySelectorAll<HTMLButtonElement>(".cell")];
  const rows = [...root.querySelectorAll<HTMLElement>("[data-unit-row]")];
  const chips = [...root.querySelectorAll<HTMLButtonElement>("[data-filter]")];
  const count = root.querySelector<HTMLElement>("[data-count]");
  const empty = root.querySelector<HTMLElement>("[data-empty]");
  const blockEE = root.querySelector<HTMLElement>('[data-block="ee"]');
  const panel = root.querySelector<HTMLElement>("[data-panel]");
  const blockBG = root.querySelector<HTMLElement>('[data-block="bg"]');
  const facade = root.querySelector<HTMLElement>("[data-facade]");
  const tabs = [...root.querySelectorAll<HTMLButtonElement>("[data-floor-tab]")];
  const inner = root.querySelector<HTMLElement>("[data-panel-inner]");
  const total = cells.length + rows.length;

  const match = (el: HTMLElement) =>
    (state.project === "all" || el.dataset.project === state.project) &&
    (state.beds === "all" || el.dataset.beds === state.beds) &&
    (state.outdoor === "all" || el.dataset.outdoor === state.outdoor);

  const apply = () => {
    let shown = 0;
    let eeShown = 0;
    let bgShown = 0;
    for (const c of cells) {
      const ok = match(c);
      c.classList.toggle("is-off", !ok);
      c.setAttribute("aria-disabled", String(!ok));
      if (ok) { shown++; eeShown++; }
    }
    for (const r of rows) {
      const ok = match(r);
      r.hidden = !ok;
      if (ok) { shown++; bgShown++; }
    }
    const showEE = state.project !== "bg" && eeShown > 0;
    const showBG = state.project !== "ee" && bgShown > 0;
    if (blockEE) blockEE.hidden = !showEE;
    if (panel) panel.hidden = !showEE;
    if (blockBG) blockBG.hidden = !showBG;
    if (empty) empty.hidden = shown > 0;
    if (count) count.textContent = `Показано квартир: ${shown} з ${total}`;
    // Keep the selected unit valid: move selection to the first matching cell.
    const sel = cells.find((c) => c.getAttribute("aria-pressed") === "true");
    if (showEE && sel && sel.classList.contains("is-off")) {
      const first = cells.find((c) => !c.classList.contains("is-off"));
      if (first) select(first, false);
    }
  };

  const set = (name: string, text: string) => {
    const el = root.querySelector<HTMLElement>(`[data-p="${name}"]`);
    if (el) el.textContent = text;
  };

  const select = (cell: HTMLButtonElement, focusFloor = true) => {
    const u = units.get(cell.dataset.unit || "");
    if (!u) return;
    cells.forEach((c) => c.setAttribute("aria-pressed", String(c === cell)));
    const render = () => {
      set("code", u.code);
      set("floor", String(u.floor));
      set("beds", String(u.beds));
      set("baths", u.baths === null ? UNKNOWN : String(u.baths));
      set("outdoorName", u.outdoor === "terrace" ? "Тераса" : "Балкон");
      set("outdoorArea", u.outdoorArea ?? `площа: ${UNKNOWN}`);
      set("total", u.totalArea ?? UNKNOWN);
      set("cta", `Запитати ціну ${u.code}`);
      const a = root.querySelector<HTMLAnchorElement>('[data-p="wa"]');
      if (a) a.href = WA + encodeURIComponent(`Вітаю! Цікавить квартира ${u.code}. Надішліть, будь ласка, ціну та планування.`);
      inner?.classList.remove("is-swapping");
    };
    if (inner && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      inner.classList.add("is-swapping");
      window.setTimeout(render, 120);
    } else render();
    if (focusFloor) setFloor(u.floor);
  };

  const setFloor = (f: number) => {
    facade?.setAttribute("data-active-floor", String(f));
    tabs.forEach((t) => t.setAttribute("aria-pressed", String(Number(t.dataset.floorTab) === f)));
  };

  chips.forEach((chip) => chip.addEventListener("click", () => {
    const key = chip.dataset.filter as Key;
    state[key] = chip.dataset.value || "all";
    chips.filter((c) => c.dataset.filter === key).forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
    apply();
  }));
  cells.forEach((c) => c.addEventListener("click", () => { if (!c.classList.contains("is-off")) select(c, false); }));
  tabs.forEach((t) => t.addEventListener("click", () => setFloor(Number(t.dataset.floorTab))));
  root.classList.add("is-interactive");
  apply();
}
