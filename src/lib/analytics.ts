type GtagFunction = (...args: unknown[]) => void;

export type QuoteFormErrorType = "validation" | "turnstile" | "server" | "network";
export type ContactType = "email" | "phone";
export type ProductLine = "tomato" | "oils";

const PII_KEYS = new Set([
  "name",
  "email",
  "phone",
  "company",
  "message",
  "address",
  "tel",
  "mailto",
]);

let quoteFormStarted = false;
const viewedSections = new Set<string>();

function getGtag(): GtagFunction | null {
  if (typeof window === "undefined") return null;
  const gtag = (window as Window & { gtag?: GtagFunction }).gtag;
  return typeof gtag === "function" ? gtag : null;
}

function sanitizeParams(
  params?: Record<string, string | number | boolean>,
): Record<string, string | number | boolean> | undefined {
  if (!params) return undefined;
  const clean: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(params)) {
    if (PII_KEYS.has(key.toLowerCase())) continue;
    clean[key] = value;
  }
  return clean;
}

export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>,
): void {
  try {
    const gtag = getGtag();
    if (!gtag) return;
    const clean = sanitizeParams(params);
    if (clean && Object.keys(clean).length > 0) {
      gtag("event", eventName, clean);
    } else {
      gtag("event", eventName);
    }
  } catch {
    // Analytics must never break the page if gtag is blocked or throws.
  }
}

export function trackGenerateLead(formCategory: string): void {
  trackEvent("generate_lead", { form_category: formCategory });
}

export function trackQuoteFormStart(): void {
  if (quoteFormStarted) return;
  quoteFormStarted = true;
  trackEvent("quote_form_start");
}

export function trackQuoteFormError(errorType: QuoteFormErrorType): void {
  trackEvent("quote_form_error", { error_type: errorType });
}

export function trackProductGroupOpen(productLine: ProductLine, groupName: string): void {
  trackEvent("product_group_open", { product_line: productLine, group_name: groupName });
}

export function trackCtaClick(ctaText: string, ctaLocation: string): void {
  trackEvent("cta_click", { cta_text: ctaText, cta_location: ctaLocation });
}

export function trackContactClick(contactType: ContactType): void {
  trackEvent("contact_click", { contact_type: contactType });
}

export function trackSectionView(sectionId: string): void {
  if (!sectionId || viewedSections.has(sectionId)) return;
  viewedSections.add(sectionId);
  trackEvent("section_view", { section_id: sectionId });
}

export function productLineFromCategory(categoryName: string): ProductLine {
  return categoryName === "Oils" ? "oils" : "tomato";
}

export function resetAnalyticsStateForTests(): void {
  quoteFormStarted = false;
  viewedSections.clear();
}
