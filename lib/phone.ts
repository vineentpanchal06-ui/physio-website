/**
 * Accepts common Indian mobile number formats and returns a clean 10-digit
 * number, or null when the number is not valid.
 *
 * Examples: +91 98765 43210, 09876543210, 9876543210
 */
export function normaliseIndianMobile(input: string): string | null {
  const digits = input.replace(/\D/g, "");

  let national = digits;

  if (national.length === 12 && national.startsWith("91")) {
    national = national.slice(2);
  }

  if (national.length === 11 && national.startsWith("0")) {
    national = national.slice(1);
  }

  return /^[6-9]\d{9}$/.test(national) ? national : null;
}

export function formatIndianMobile(national: string): string {
  return `+91 ${national.slice(0, 5)} ${national.slice(5)}`;
}
