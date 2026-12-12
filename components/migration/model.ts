/**
 * Scroll model for the Cegid → Odoo scene. `p` is 0 → 1 across the pinned section.
 * Accounts and amounts are illustrative examples, not client data.
 */
export const ACCOUNTS: { code: string; label: string; amount: number }[] = [
  { code: "401000", label: "Fournisseurs", amount: 248_310.0 },
  { code: "411000", label: "Clients", amount: 386_420.5 },
  { code: "445660", label: "TVA déductible", amount: 52_118.4 },
  { code: "512000", label: "Banque", amount: 174_905.75 },
  { code: "607000", label: "Achats", amount: 291_644.2 },
  { code: "707000", label: "Ventes", amount: 131_131.15 },
];

/** Row that arrives with duplicates and gets fixed. */
export const ERROR_ROW = 1;
/** Extra amount the duplicates add to Odoo until they are merged. */
export const DUPLICATE_AMOUNT = 18_240.0;

const START = 0.1;
const STEP = 0.09;
const DUR = 0.11;
const ERR_LEN = 0.1;

export const SOURCE_TOTAL = ACCOUNTS.reduce((s, a) => s + a.amount, 0);
export const ALL_MOVED_AT = START + (ACCOUNTS.length - 1) * STEP + DUR;
export const BALANCED_AT = ALL_MOVED_AT + 0.06;

export type RowState = "pending" | "moving" | "mismatch" | "done";

export function rowState(i: number, p: number): RowState {
  const s = START + i * STEP;
  const e = s + DUR;
  if (p < s) return "pending";
  if (p < e) return "moving";
  if (i === ERROR_ROW && p < e + ERR_LEN) return "mismatch";
  return "done";
}

const ERR_START = START + ERROR_ROW * STEP + DUR;

/** [active from, done from] for each checklist step. */
export const STEP_WINDOWS: [number, number][] = [
  [0, START],
  [START, ALL_MOVED_AT],
  [ERR_START, ERR_START + ERR_LEN],
  [ALL_MOVED_AT, BALANCED_AT],
];

export type StepState = "todo" | "active" | "done";

export function stepState(i: number, p: number): StepState {
  const [a, d] = STEP_WINDOWS[i];
  return p >= d ? "done" : p >= a ? "active" : "todo";
}

/** Total currently in Odoo, given each row's state. */
export function targetTotal(states: RowState[]) {
  return states.reduce((sum, st, i) => {
    if (st === "done") return sum + ACCOUNTS[i].amount;
    if (st === "mismatch") return sum + ACCOUNTS[i].amount + DUPLICATE_AMOUNT;
    return sum;
  }, 0);
}

const eur = new Intl.NumberFormat("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const formatAmount = (n: number) => eur.format(n);
