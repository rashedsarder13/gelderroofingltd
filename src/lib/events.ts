/** Lightweight bridge so a service's "Ask about…" button can pre-fill the contact form. */
export const SELECT_SERVICE_EVENT = "gelder:select-service";

export function selectServiceInForm(serviceId: string) {
  window.dispatchEvent(new CustomEvent<string>(SELECT_SERVICE_EVENT, { detail: serviceId }));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById("contact")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}
