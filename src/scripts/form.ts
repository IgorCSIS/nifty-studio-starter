import { brand } from "../data/brand";
import { withBase } from "../lib/paths";

export function initContactForm(): void {
  const form = document.querySelector<HTMLFormElement>("[data-contact-form]");
  const status = document.querySelector<HTMLElement>("[data-form-status]");
  if (!form) return;

  form.addEventListener("submit", async (event) => {
    const key = brand.forms.web3formsAccessKey;
    if (!key || key === "YOUR_WEB3FORMS_ACCESS_KEY") {
      event.preventDefault();
      if (status) {
        status.hidden = false;
        status.textContent = "This starter form is not wired yet. Add the Web3Forms key, then send again.";
      }
      return;
    }

    event.preventDefault();
    if (status) {
      status.hidden = false;
      status.textContent = "Sending.";
    }

    try {
      const response = await fetch(brand.forms.endpoint, {
        method: "POST",
        body: new FormData(form),
      });
      const payload = (await response.json()) as { success?: boolean; message?: string };
      if (!response.ok || !payload.success) {
        throw new Error(payload.message || "The form could not send.");
      }
      window.location.href = withBase(brand.forms.successPath);
    } catch (error) {
      if (status) {
        status.hidden = false;
        status.textContent =
          error instanceof Error ? error.message : "The form could not send. Email the business directly.";
      }
    }
  });
}
