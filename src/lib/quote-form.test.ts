import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  caretAfterPhoneFormat,
  formatPhoneInput,
  isCompleteEmail,
  isValidOptionalPhone,
  messageForWorkerError,
} from "./quote-form.ts";

describe("email validator", () => {
  it("accepts a complete address with a TLD of at least two letters", () => {
    assert.equal(isCompleteEmail("buyer@example.com"), true);
    assert.equal(isCompleteEmail("  sales@ironrootingredients.com  "), true);
  });

  it("rejects an incomplete domain like andrew@ironrootstrategy.c", () => {
    assert.equal(isCompleteEmail("andrew@ironrootstrategy.c"), false);
    assert.equal(isCompleteEmail("andrew@ironrootstrategy"), false);
    assert.equal(isCompleteEmail("andrew@"), false);
    assert.equal(isCompleteEmail(""), false);
  });
});

describe("phone formatter", () => {
  it("formats a US number as the visitor types", () => {
    assert.equal(formatPhoneInput("239"), "(239");
    assert.equal(formatPhoneInput("239341"), "(239) 341");
    assert.equal(formatPhoneInput("2393414766"), "(239) 341-4766");
  });

  it("formats a leading 1 or +1 as +1 (239) 341-4766", () => {
    assert.equal(formatPhoneInput("12393414766"), "+1 (239) 341-4766");
    assert.equal(formatPhoneInput("+12393414766"), "+1 (239) 341-4766");
  });

  it("does not force US formatting for another country code", () => {
    assert.equal(formatPhoneInput("+44 20 7946 0958"), "+44 20 7946 0958");
    assert.equal(formatPhoneInput("+44(20)7946-0958"), "+44207946-0958");
  });

  it("blocks letters and stops extra US digits", () => {
    assert.equal(formatPhoneInput("239abc3414766"), "(239) 341-4766");
    assert.equal(formatPhoneInput("239341476699"), "(239) 341-4766");
    assert.equal(formatPhoneInput("1239341476699"), "+1 (239) 341-4766");
  });

  it("cleans a pasted number in any common format", () => {
    assert.equal(formatPhoneInput("(239) 341-4766"), "(239) 341-4766");
    assert.equal(formatPhoneInput("239.341.4766"), "(239) 341-4766");
    assert.equal(formatPhoneInput("+1 239 341 4766"), "+1 (239) 341-4766");
  });

  it("keeps the caret after the same digit count", () => {
    assert.equal(caretAfterPhoneFormat("2393", "(239) 3", 4), 7);
  });
});

describe("phone validator", () => {
  it("treats a blank phone as valid because the field is optional", () => {
    assert.equal(isValidOptionalPhone(""), true);
    assert.equal(isValidOptionalPhone("   "), true);
  });

  it("requires exactly 10 digits for a US number", () => {
    assert.equal(isValidOptionalPhone("(239) 341-4766"), true);
    assert.equal(isValidOptionalPhone("+1 (239) 341-4766"), true);
    assert.equal(isValidOptionalPhone("239341476"), false);
    assert.equal(isValidOptionalPhone("2399393939393939"), false);
  });

  it("requires 7 to 15 digits for an international number", () => {
    assert.equal(isValidOptionalPhone("+44 20 7946 0958"), true);
    assert.equal(isValidOptionalPhone("+44 123"), false);
  });
});

describe("worker error messages", () => {
  it("maps 400 validation and Turnstile errors to friendly copy", () => {
    assert.equal(
      messageForWorkerError(400, "email is required."),
      "Please enter a complete email address.",
    );
    assert.equal(
      messageForWorkerError(400, "phone is invalid."),
      "Please enter a valid phone number.",
    );
    assert.equal(
      messageForWorkerError(400, "Turnstile verification failed."),
      "The spam check expired. Please try again.",
    );
    assert.equal(
      messageForWorkerError(400, "category is required."),
      "Please check the form and try again.",
    );
  });

  it("keeps the generic message for 5xx responses", () => {
    assert.equal(
      messageForWorkerError(500, "upstream failed"),
      "We could not send your message. Please try again or email us directly.",
    );
  });
});
