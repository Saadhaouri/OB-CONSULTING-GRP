/** Lets another section (the cost simulator) fill in the contact form before scrolling to it. */
export const PREFILL_EVENT = "ob:prefill-contact";
export type PrefillDetail = { message: string; service?: string };
