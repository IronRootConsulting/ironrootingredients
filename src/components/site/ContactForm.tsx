import { useEffect, useRef, useState, type FormEvent } from "react";
import { trackGenerateLead, trackQuoteFormError, trackQuoteFormStart } from "@/lib/analytics";
import {
  EMAIL_ERROR,
  GENERIC_SEND_ERROR,
  PHONE_ERROR,
  caretAfterPhoneFormat,
  formatPhoneInput,
  isCompleteEmail,
  isValidOptionalPhone,
  messageForWorkerError,
  workerErrorType,
} from "@/lib/quote-form";

const categories = ["Tomato Products", "Oils", "Other"] as const;
type Category = (typeof categories)[number];

const quoteEndpoint = (import.meta.env.VITE_QUOTE_ENDPOINT ?? "").trim();
const turnstileSiteKey = (import.meta.env.VITE_TURNSTILE_SITE_KEY ?? "").trim();
const formConfigured = quoteEndpoint.length > 0 && turnstileSiteKey.length > 0;
const businessEmail = "Andrew@IronRootIngredients.com";

const fieldClass =
  "w-full border border-border bg-white px-4 py-3 text-sm text-graphite outline-none transition-colors focus:border-gold";

type TurnstileApi = {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      callback?: (token: string) => void;
      "expired-callback"?: () => void;
      "error-callback"?: () => void;
    },
  ) => string;
  reset: (widgetId?: string) => void;
  remove: (widgetId?: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

function loadTurnstile(): Promise<TurnstileApi> {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>("script[data-turnstile]");
    const script = existing ?? document.createElement("script");
    const done = () => {
      if (window.turnstile) resolve(window.turnstile);
      else reject(new Error("Turnstile did not load."));
    };
    script.addEventListener("load", done);
    script.addEventListener("error", () => reject(new Error("Turnstile did not load.")));
    if (!existing) {
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.defer = true;
      script.dataset.turnstile = "true";
      document.head.appendChild(script);
    } else if (window.turnstile) {
      resolve(window.turnstile);
    }
  });
}

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [phone, setPhone] = useState("");
  const widgetHost = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const tokenRef = useRef("");
  const phoneInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!formConfigured || !widgetHost.current) return;
    let cancelled = false;
    loadTurnstile()
      .then((api) => {
        if (cancelled || !widgetHost.current || widgetId.current) return;
        widgetId.current = api.render(widgetHost.current, {
          sitekey: turnstileSiteKey,
          callback: (token) => {
            tokenRef.current = token;
          },
          "expired-callback": () => {
            tokenRef.current = "";
          },
          "error-callback": () => {
            tokenRef.current = "";
          },
        });
      })
      .catch(() => {
        if (!cancelled) setError("The verification check could not load. Please email us instead.");
      });
    return () => {
      cancelled = true;
      if (widgetId.current && window.turnstile) {
        window.turnstile.remove(widgetId.current);
        widgetId.current = null;
      }
    };
  }, []);

  function resetTurnstile() {
    tokenRef.current = "";
    if (widgetId.current && window.turnstile) {
      window.turnstile.reset(widgetId.current);
    }
  }

  function failSubmit(
    message: string,
    errorType: "validation" | "turnstile" | "server" | "network",
  ) {
    trackQuoteFormError(errorType);
    setError(message);
    setStatus("idle");
    resetTurnstile();
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const company = String(form.get("company") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const phoneValue = phone.trim();
    const category = String(form.get("category") ?? "") as Category;
    const message = String(form.get("message") ?? "").trim();
    const website = String(form.get("website") ?? "");

    setError(null);
    setEmailError(null);
    setPhoneError(null);

    if (!name || name.length > 120) {
      failSubmit("Please enter your name (120 characters or fewer).", "validation");
      return;
    }
    if (company.length > 160) {
      failSubmit("Company must be 160 characters or fewer.", "validation");
      return;
    }
    if (!isCompleteEmail(email)) {
      setEmailError(EMAIL_ERROR);
      failSubmit(EMAIL_ERROR, "validation");
      return;
    }
    if (!isValidOptionalPhone(phoneValue)) {
      setPhoneError(PHONE_ERROR);
      failSubmit(PHONE_ERROR, "validation");
      return;
    }
    if (!categories.includes(category)) {
      failSubmit("Please choose a category.", "validation");
      return;
    }
    if (!message || message.length > 4000) {
      failSubmit("Please enter a message (4000 characters or fewer).", "validation");
      return;
    }
    if (website.trim() !== "") {
      setStatus("sent");
      return;
    }
    if (!tokenRef.current) {
      failSubmit("Please complete the verification check.", "turnstile");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(quoteEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          company,
          email,
          phone: phoneValue,
          category,
          message,
          turnstileToken: tokenRef.current,
          website,
        }),
      });
      let body: { ok?: boolean; error?: string } = {};
      try {
        body = (await response.json()) as { ok?: boolean; error?: string };
      } catch {
        body = {};
      }
      if (!response.ok || body.ok !== true) {
        const friendly = messageForWorkerError(response.status, body.error);
        if (friendly === EMAIL_ERROR) setEmailError(EMAIL_ERROR);
        if (friendly === PHONE_ERROR) setPhoneError(PHONE_ERROR);
        failSubmit(friendly, workerErrorType(response.status, body.error));
        return;
      }
      trackGenerateLead(category);
      setStatus("sent");
    } catch {
      failSubmit(GENERIC_SEND_ERROR, "network");
    }
  }

  if (!formConfigured) {
    return (
      <div className="border border-gold bg-white p-10">
        <p className="eyebrow">Request a Quote</p>
        <p className="mt-4 font-serif text-2xl text-navy">Email us to request a quote.</p>
        <p className="mt-3 text-sm text-graphite/80">
          The online form is not available yet. Please email{" "}
          <a href={"mailto:" + businessEmail} className="underline [overflow-wrap:anywhere]">
            {businessEmail}
          </a>{" "}
          with the product, pack size, and volume you need.
        </p>
      </div>
    );
  }

  if (status === "sent") {
    return (
      <div className="border border-gold bg-white p-10">
        <p className="eyebrow">Received</p>
        <p className="mt-4 font-serif text-2xl text-navy">Thanks — we'll be in touch shortly.</p>
        <p className="mt-3 text-sm text-graphite/80">
          Your request has been sent to our team. Expect a reply with next steps on samples,
          specifications, and volumes.
        </p>
      </div>
    );
  }

  return (
    <form
      noValidate
      data-clarity-mask="true"
      onSubmit={onSubmit}
      onFocusCapture={trackQuoteFormStart}
      onInput={trackQuoteFormStart}
      className="space-y-5"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mono-label text-steel">
            Name
          </label>
          <input id="name" name="name" required maxLength={120} className={"mt-2 " + fieldClass} />
        </div>
        <div>
          <label htmlFor="company" className="mono-label text-steel">
            Company
          </label>
          <input id="company" name="company" maxLength={160} className={"mt-2 " + fieldClass} />
        </div>
        <div>
          <label htmlFor="email" className="mono-label text-steel">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            maxLength={200}
            aria-invalid={emailError ? true : undefined}
            aria-describedby={emailError ? "email-error" : undefined}
            onBlur={(event) => {
              const value = event.currentTarget.value.trim();
              setEmailError(value && !isCompleteEmail(value) ? EMAIL_ERROR : null);
            }}
            className={"mt-2 " + fieldClass}
          />
          {emailError ? (
            <p id="email-error" className="mt-2 text-sm text-destructive">
              {emailError}
            </p>
          ) : null}
        </div>
        <div>
          <label htmlFor="phone" className="mono-label text-steel">
            Phone
          </label>
          <input
            ref={phoneInputRef}
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={60}
            value={phone}
            aria-invalid={phoneError ? true : undefined}
            aria-describedby={phoneError ? "phone-error" : undefined}
            onChange={(event) => {
              const raw = event.currentTarget.value;
              const caret = event.currentTarget.selectionStart ?? raw.length;
              const formatted = formatPhoneInput(raw);
              setPhone(formatted);
              const nextCaret = caretAfterPhoneFormat(raw, formatted, caret);
              requestAnimationFrame(() => {
                phoneInputRef.current?.setSelectionRange(nextCaret, nextCaret);
              });
            }}
            onBlur={() => {
              setPhoneError(phone && !isValidOptionalPhone(phone) ? PHONE_ERROR : null);
            }}
            className={"mt-2 " + fieldClass}
          />
          {phoneError ? (
            <p id="phone-error" className="mt-2 text-sm text-destructive">
              {phoneError}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label htmlFor="category" className="mono-label text-steel">
          Category of Interest
        </label>
        <select
          id="category"
          name="category"
          defaultValue="Tomato Products"
          className={"mt-2 " + fieldClass}
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="mono-label text-steel">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          maxLength={4000}
          rows={5}
          className={"mt-2 " + fieldClass}
        />
      </div>

      <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div ref={widgetHost} />

      {error ? <p className="text-sm text-destructive">{error}</p> : null}

      <button
        type="submit"
        disabled={status === "sending"}
        data-cta="Request a Quote"
        data-cta-location="contact"
        className="mono-label w-full bg-gold px-8 py-4 text-navy transition-colors hover:bg-gold-strong disabled:opacity-60 sm:w-auto"
      >
        {status === "sending" ? "Sending" : "Request a Quote"}
      </button>
    </form>
  );
}
