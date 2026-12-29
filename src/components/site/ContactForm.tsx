import { useEffect, useRef, useState, type FormEvent } from "react";
import { trackGenerateLead, trackQuoteFormError, trackQuoteFormStart } from "@/lib/analytics";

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

function validEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);
  const widgetHost = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const tokenRef = useRef("");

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

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const company = String(form.get("company") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const phone = String(form.get("phone") ?? "").trim();
    const category = String(form.get("category") ?? "") as Category;
    const message = String(form.get("message") ?? "").trim();
    const website = String(form.get("website") ?? "");

    setError(null);

    if (!name || name.length > 120) {
      trackQuoteFormError("validation");
      setError("Please enter your name (120 characters or fewer).");
      return;
    }
    if (company.length > 160) {
      trackQuoteFormError("validation");
      setError("Company must be 160 characters or fewer.");
      return;
    }
    if (!email || email.length > 200 || !validEmail(email)) {
      trackQuoteFormError("validation");
      setError("Please enter a valid email address.");
      return;
    }
    if (phone.length > 60) {
      trackQuoteFormError("validation");
      setError("Phone must be 60 characters or fewer.");
      return;
    }
    if (!categories.includes(category)) {
      trackQuoteFormError("validation");
      setError("Please choose a category.");
      return;
    }
    if (!message || message.length > 4000) {
      trackQuoteFormError("validation");
      setError("Please enter a message (4000 characters or fewer).");
      return;
    }
    if (website.trim() !== "") {
      setStatus("sent");
      return;
    }
    if (!tokenRef.current) {
      trackQuoteFormError("turnstile");
      setError("Please complete the verification check.");
      return;
    }

    setStatus("sending");
    let serverFailed = false;
    try {
      const response = await fetch(quoteEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          company,
          email,
          phone,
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
        serverFailed = true;
        trackQuoteFormError("server");
        throw new Error("We could not send your message. Please try again or email us directly.");
      }
      trackGenerateLead(category);
      setStatus("sent");
    } catch (submitError) {
      if (!serverFailed) trackQuoteFormError("network");
      setStatus("idle");
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Something went wrong. Please try again.",
      );
      if (widgetId.current && window.turnstile) {
        window.turnstile.reset(widgetId.current);
        tokenRef.current = "";
      }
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
            className={"mt-2 " + fieldClass}
          />
        </div>
        <div>
          <label htmlFor="phone" className="mono-label text-steel">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            maxLength={60}
            className={"mt-2 " + fieldClass}
          />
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
