import { brand } from "../data/brand";

function money(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(Math.round(value / 500) * 500);
}

function selectedValue(form: HTMLFormElement, name: string): string {
  const field = form.elements.namedItem(name);
  if (field instanceof RadioNodeList) return field.value;
  if (field instanceof HTMLSelectElement) return field.value;
  return "";
}

function currentRange(form: HTMLFormElement): { min: number; max: number; brief: string } {
  const serviceId = selectedValue(form, "service");
  const sizeId = selectedValue(form, "size");
  const finishId = selectedValue(form, "finish");
  const timelineId = selectedValue(form, "timeline");
  const city = selectedValue(form, "city");

  const service = brand.services.items.find((item) => item.id === serviceId) ?? brand.services.items[0];
  const size = brand.estimator.sizes.find((item) => item.id === sizeId) ?? brand.estimator.sizes[1];
  const finish = brand.estimator.finishes.find((item) => item.id === finishId) ?? brand.estimator.finishes[1];
  const timeline = brand.estimator.timelines.find((item) => item.id === timelineId) ?? brand.estimator.timelines[0];

  const factor = size.multiplier * finish.multiplier;
  const min = service.estimateMin * factor;
  const max = service.estimateMax * factor;

  const brief = [
    `Project brief for ${brand.business.name}`,
    `Service: ${service.name}`,
    `Size: ${size.label}`,
    `Finish: ${finish.label}`,
    `Timeline: ${timeline.label}`,
    `City: ${city}`,
    `Planning range: ${money(min)} to ${money(max)}`,
    "",
    "Notes:",
  ].join("\n");

  return { min, max, brief };
}

export function initEstimator(): void {
  const form = document.querySelector<HTMLFormElement>("[data-estimator]");
  const rangeEl = document.querySelector<HTMLElement>("[data-estimate-range]");
  const apply = document.querySelector<HTMLButtonElement>("[data-estimate-apply]");
  const brief = document.querySelector<HTMLTextAreaElement>("[data-brief]");
  if (!form || !rangeEl) return;

  const update = () => {
    const next = currentRange(form);
    rangeEl.textContent = `${money(next.min)} to ${money(next.max)}`;
  };

  form.addEventListener("input", update);
  form.addEventListener("change", update);
  update();

  apply?.addEventListener("click", () => {
    const next = currentRange(form);
    if (brief) {
      brief.value = next.brief;
      brief.focus();
    }
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}
