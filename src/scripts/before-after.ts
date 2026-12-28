function setPosition(root: HTMLElement, value: number): void {
  const before = root.querySelector<HTMLElement>("[data-compare-before]");
  const handle = root.querySelector<HTMLElement>("[data-compare-handle]");
  const clamped = Math.min(100, Math.max(0, value));
  if (before) before.style.clipPath = `inset(0 ${100 - clamped}% 0 0)`;
  if (handle) handle.style.left = `${clamped}%`;
}

export function initBeforeAfter(): void {
  document.querySelectorAll<HTMLElement>("[data-compare]").forEach((root) => {
    const range = root.querySelector<HTMLInputElement>("[data-compare-range]");
    if (!range) return;
    setPosition(root, Number(range.value));
    range.addEventListener("input", () => {
      setPosition(root, Number(range.value));
    });
  });
}
