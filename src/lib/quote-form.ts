export const EMAIL_ERROR = "Please enter a complete email address.";
export const PHONE_ERROR = "Please enter a valid phone number.";
export const FORM_CHECK_ERROR = "Please check the form and try again.";
export const TURNSTILE_EXPIRED_ERROR = "The spam check expired. Please try again.";
export const GENERIC_SEND_ERROR =
  "We could not send your message. Please try again or email us directly.";

export function isCompleteEmail(value: string): boolean {
  const email = value.trim();
  if (!email || email.length > 200) return false;
  return /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(email);
}

export function phoneDigits(value: string): string {
  return value.replace(/\D/g, "");
}

function isInternationalPhone(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed.startsWith("+")) return false;
  const digits = phoneDigits(trimmed);
  return digits.length === 0 || !digits.startsWith("1");
}

function formatUsNational(digits: string): string {
  if (!digits) return "";
  if (digits.length <= 3) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

function cleanInternational(raw: string): string {
  const trimmed = raw.trimStart();
  let digits = 0;
  let out = "+";
  for (const char of trimmed.slice(1)) {
    if (/\d/.test(char)) {
      if (digits >= 15) break;
      out += char;
      digits += 1;
    } else if (char === " " || char === "-") {
      out += char;
    }
  }
  return out;
}

export function formatPhoneInput(raw: string): string {
  const trimmed = raw.trimStart();
  if (!trimmed) return "";

  const digits = phoneDigits(trimmed);
  if (trimmed.startsWith("+") && (digits.length === 0 || !digits.startsWith("1"))) {
    return cleanInternational(trimmed);
  }

  if (!digits) return trimmed.startsWith("+") ? "+" : "";

  const leadingCountryCode = digits.startsWith("1");
  const national = (leadingCountryCode ? digits.slice(1) : digits).slice(0, 10);
  const formattedNational = formatUsNational(national);

  if (!leadingCountryCode) return formattedNational;
  if (!formattedNational) return trimmed.startsWith("+") ? "+1" : "1";
  return `+1 ${formattedNational}`;
}

export function caretAfterPhoneFormat(previous: string, next: string, caret: number): number {
  const digitsBefore = previous.slice(0, Math.max(0, caret)).replace(/\D/g, "").length;
  if (digitsBefore === 0) {
    if (next.startsWith("+") && previous.slice(0, Math.max(0, caret)).includes("+")) return 1;
    return next.startsWith("(") && previous.slice(0, Math.max(0, caret)).length > 0 ? 1 : 0;
  }
  let seen = 0;
  for (let index = 0; index < next.length; index += 1) {
    if (/\d/.test(next[index] ?? "")) {
      seen += 1;
      if (seen === digitsBefore) return index + 1;
    }
  }
  return next.length;
}

export function isValidOptionalPhone(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return true;
  const digits = phoneDigits(trimmed);
  if (isInternationalPhone(trimmed)) {
    return digits.length >= 7 && digits.length <= 15;
  }
  if (digits.length === 10) return true;
  return digits.length === 11 && digits.startsWith("1");
}

export function messageForWorkerError(status: number, error: string | undefined): string {
  if (status >= 500) return GENERIC_SEND_ERROR;
  const text = (error ?? "").toLowerCase();
  if (text.includes("turnstile")) return TURNSTILE_EXPIRED_ERROR;
  if (status === 400) {
    if (text.includes("email")) return EMAIL_ERROR;
    if (text.includes("phone")) return PHONE_ERROR;
    return FORM_CHECK_ERROR;
  }
  return GENERIC_SEND_ERROR;
}

export function workerErrorType(
  status: number,
  error: string | undefined,
): "validation" | "turnstile" | "server" {
  const text = (error ?? "").toLowerCase();
  if (text.includes("turnstile")) return "turnstile";
  if (status === 400) return "validation";
  return "server";
}
