import { contact } from '@/lib/data';

/**
 * A wa.me link opens a chat the visitor types into themselves — nothing is
 * ever sent on anyone's behalf. `text` only prefills the box so Shazib can
 * see where the lead came from; the visitor can edit or clear it first.
 *
 * Derived from `contact.phone`, so it assumes WhatsApp is on that number.
 */
export function whatsappHref(text?: string): string {
  const number = contact.phone.replace(/\D/g, '');
  return text
    ? `https://wa.me/${number}?text=${encodeURIComponent(text)}`
    : `https://wa.me/${number}`;
}

export const WHATSAPP_PREFILL = 'Hi Shazib — I came from your portfolio site.';
