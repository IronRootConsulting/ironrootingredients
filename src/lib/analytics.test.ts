import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";

import {
  resetAnalyticsStateForTests,
  trackContactClick,
  trackEvent,
  trackGenerateLead,
  trackProductGroupOpen,
  trackQuoteFormStart,
} from "./analytics.ts";

type GtagCall = unknown[];

function installWindow(impl?: ((...args: unknown[]) => void) | null) {
  const calls: GtagCall[] = [];
  if (impl === null) {
    (globalThis as { window: object }).window = {};
    return calls;
  }
  (globalThis as { window: { gtag: (...args: unknown[]) => void } }).window = {
    gtag: (...args: unknown[]) => {
      calls.push(args);
      impl?.(...args);
    },
  };
  return calls;
}

describe("analytics helper", () => {
  beforeEach(() => {
    resetAnalyticsStateForTests();
    installWindow();
  });

  it("calls window.gtag with event name and params", () => {
    const calls = installWindow();
    trackEvent("cta_click", { cta_text: "Request a Quote", cta_location: "hero" });
    assert.deepEqual(calls, [
      ["event", "cta_click", { cta_text: "Request a Quote", cta_location: "hero" }],
    ]);
  });

  it("does nothing and does not throw when gtag is missing", () => {
    installWindow(null);
    assert.doesNotThrow(() => trackEvent("generate_lead", { form_category: "Oils" }));
  });

  it("does not throw when gtag itself throws", () => {
    installWindow(() => {
      throw new Error("blocked");
    });
    assert.doesNotThrow(() => trackEvent("contact_click", { contact_type: "email" }));
  });

  it("strips PII keys if they are ever passed", () => {
    const calls = installWindow();
    trackEvent("generate_lead", {
      form_category: "Tomato Products",
      email: "buyer@example.com",
      name: "Pat",
      phone: "2395550100",
      company: "Example Co",
      message: "Need paste",
    });
    assert.deepEqual(calls[0], ["event", "generate_lead", { form_category: "Tomato Products" }]);
  });

  it("fires quote_form_start only once per page load", () => {
    const calls = installWindow();
    trackQuoteFormStart();
    trackQuoteFormStart();
    assert.equal(calls.length, 1);
    assert.deepEqual(calls[0], ["event", "quote_form_start"]);
  });
});

describe("generate_lead", () => {
  beforeEach(() => {
    resetAnalyticsStateForTests();
  });

  it("fires with form_category and no PII", () => {
    const calls = installWindow();
    trackGenerateLead("Oils");
    assert.equal(calls.length, 1);
    assert.equal(calls[0]?.[0], "event");
    assert.equal(calls[0]?.[1], "generate_lead");
    const params = calls[0]?.[2] as Record<string, string>;
    assert.deepEqual(params, { form_category: "Oils" });
    assert.equal("email" in params, false);
    assert.equal("name" in params, false);
    assert.equal("phone" in params, false);
    assert.equal("company" in params, false);
    assert.equal("message" in params, false);
  });
});

describe("contact_click", () => {
  it("fires with contact_type only and never the address or number", () => {
    const calls = installWindow();
    trackContactClick("email");
    trackContactClick("phone");
    assert.deepEqual(calls, [
      ["event", "contact_click", { contact_type: "email" }],
      ["event", "contact_click", { contact_type: "phone" }],
    ]);
    for (const call of calls) {
      const serialized = JSON.stringify(call);
      assert.equal(serialized.includes("@"), false);
      assert.equal(serialized.includes("239"), false);
      assert.equal(serialized.includes("mailto"), false);
      assert.equal(serialized.includes("tel:"), false);
    }
  });
});

describe("product_group_open", () => {
  it("fires with product_line and group_name and no PII", () => {
    const calls = installWindow();
    trackProductGroupOpen("tomato", "Tomato paste — hot break");
    assert.deepEqual(calls, [
      [
        "event",
        "product_group_open",
        { product_line: "tomato", group_name: "Tomato paste — hot break" },
      ],
    ]);
    const params = calls[0]?.[2] as Record<string, string>;
    assert.deepEqual(Object.keys(params).sort(), ["group_name", "product_line"]);
  });
});
