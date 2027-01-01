/**
 * Ballpark estimator. Service, finish and size give a live range and
 * timeline from the brand file. The send button fills in the quote form and
 * scrolls to it.
 */
import { money, rangeNote } from "../lib/estimate";
import { scrollToId } from "./motion";

interface Range {
  min: number;
  max: number;
  timeline: string;
}

interface Data {
  jobs: { id: string; project: string; sizes: { label: string; ranges: Range[] }[] }[];
  finishes: string[];
  budgets: { label: string; upTo?: number }[];
  region: string;
}

export function initEstimator(): void {
  const root = document.querySelector<HTMLElement>("[data-estimator]");
  const source = root?.querySelector("[data-estimates]")?.textContent;
  const sizeSelect = root?.querySelector<HTMLSelectElement>("[data-estimate-scope]");
  if (!root || !source || !sizeSelect) return;

  const data = JSON.parse(source) as Data;
  const typeButtons = [...root.querySelectorAll<HTMLButtonElement>("[data-estimate-type]")];
  const finishButtons = [...root.querySelectorAll<HTMLButtonElement>("[data-estimate-finish]")];
  const pictures = [...root.querySelectorAll<HTMLElement>("[data-estimate-room]")];
  const say = (name: string, text: string): void => {
    const el = root.querySelector<HTMLElement>(`[data-estimate-${name}]`);
    if (el) el.textContent = text;
  };

  let job = data.jobs[0];
  let finish = Math.max(0, finishButtons.findIndex((b) => b.getAttribute("aria-pressed") === "true"));

  const current = () => {
    const size = job.sizes[Number(sizeSelect.value)] ?? job.sizes[0];
    return { size, range: size.ranges[finish] };
  };

  const render = (): void => {
    typeButtons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.estimateType === job.id)));
    finishButtons.forEach((b, i) => b.setAttribute("aria-pressed", String(i === finish)));
    pictures.forEach((p) => p.classList.toggle("is-shown", p.dataset.estimateRoom === job.id));

    const { size, range } = current();
    say("finish-note", finishButtons[finish]?.dataset.note ?? "");
    say("price", `${money(range.min)} to ${money(range.max)}`);
    say("timeline", range.timeline);
    say("note", rangeNote(job.project, data.finishes[finish], size.label, data.region));
  };

  const pick = (id: string | undefined): void => {
    const next = data.jobs.find((j) => j.id === id);
    if (!next) return;
    job = next;
    sizeSelect.replaceChildren(...job.sizes.map((s, i) => new Option(s.label, String(i))));
    sizeSelect.value = "0";
    render();
  };

  typeButtons.forEach((b) => b.addEventListener("click", () => pick(b.dataset.estimateType)));
  finishButtons.forEach((b, i) =>
    b.addEventListener("click", () => {
      finish = i;
      render();
    }),
  );
  sizeSelect.addEventListener("change", render);

  // "Price a kitchen" and its siblings arrive with the service already picked.
  document.querySelectorAll<HTMLElement>("[data-estimate-pick]").forEach((link) => {
    link.addEventListener("click", () => pick(link.dataset.estimatePick));
  });

  root.querySelector("[data-estimate-send]")?.addEventListener("click", () => {
    const { size, range } = current();
    const project = document.querySelector<HTMLSelectElement>("#q-project");
    const budget = document.querySelector<HTMLSelectElement>("#q-budget");
    const details = document.querySelector<HTMLTextAreaElement>("#q-details");
    const middle = (range.min + range.max) / 2;

    if (project) project.value = job.project;
    if (budget) budget.value = (data.budgets.find((b) => b.upTo === undefined || middle < b.upTo) ?? data.budgets[0]).label;
    if (details) {
      details.value = `I used the ballpark estimator. Project: ${job.project}. Finish: ${data.finishes[finish]}. Scope: ${size.label}. Estimated range: ${money(range.min)} to ${money(range.max)}. Timeline: ${range.timeline}.`;
      details.dispatchEvent(new Event("input"));
    }

    scrollToId("quote");
    details?.focus({ preventScroll: true });
  });

  render();
}
