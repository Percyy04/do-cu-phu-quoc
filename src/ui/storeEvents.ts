// Optional analytics integration. Payloads contain no form data or contact details.
export function trackStoreAction(
  action: "zalo_click" | "request_submitted",
  context: string,
) {
  window.dispatchEvent(
    new CustomEvent("storefront:action", { detail: { action, context } }),
  );
}
