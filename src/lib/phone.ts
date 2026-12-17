/** Ghana phone helpers. Accepts "0554605374", "055 460 5374", "+233554605374". */

/** Strip formatting and return E.164 digits without "+", e.g. "233554605374". */
export function toIntlDigits(input: string): string {
  const d = input.replace(/\D/g, "");
  if (d.startsWith("233")) return d;
  if (d.startsWith("0")) return "233" + d.slice(1);
  return d;
}

export const telHref = (n: string) => `tel:+${toIntlDigits(n)}`;

export const whatsappHref = (n: string, text?: string) =>
  `https://wa.me/${toIntlDigits(n)}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

/** Display as "055 460 5374". */
export function formatLocal(n: string): string {
  const d = toIntlDigits(n);
  const local = "0" + d.slice(3);
  return local.length === 10 ? `${local.slice(0, 3)} ${local.slice(3, 6)} ${local.slice(6)}` : n;
}

/** Ghana mobile/landline: 0 + 9 digits, or +233 + 9 digits. */
export const GHANA_PHONE_RE = /^(?:\+?233|0)[235]\d{8}$/;
