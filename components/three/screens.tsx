/**
 * The four screens shown on the 3D monitor (rendered with drei <Html>).
 * Fixed 640×384 px canvas, decorative only: the same information is in the
 * DOM captions next to the scene, so these are aria-hidden.
 * Figures on these mock screens are illustrative UI, not company stats.
 */
import type { ComponentType, CSSProperties } from "react";
import { pick, type Locale, type Localized } from "@/content/i18n";

/** Words on the mock screens. Code, API paths and account numbers stay as they are. */
const TEXT: Localized<{
  erpTitle: string;
  erpMenu: string[];
  erpKpis: string[];
  erpStates: string[];
  reconciled: string;
  match: string;
  apiTitle: string;
  live: string;
}> = {
  en: {
    erpTitle: "Odoo 17 / Sales",
    erpMenu: ["Sales", "Inventory", "Invoicing", "Purchase", "Reports"],
    erpKpis: ["Quotations", "Orders", "To invoice"],
    erpStates: ["Paid", "Posted", "Draft"],
    reconciled: "Trial balance reconciled",
    match: "match",
    apiTitle: "api console",
    live: "live",
  },
  fr: {
    erpTitle: "Odoo 17 / Ventes",
    erpMenu: ["Ventes", "Inventaire", "Facturation", "Achats", "Rapports"],
    erpKpis: ["Devis", "Commandes", "À facturer"],
    erpStates: ["Payée", "Comptabilisée", "Brouillon"],
    reconciled: "Balance générale rapprochée",
    match: "équilibrée",
    apiTitle: "console api",
    live: "en ligne",
  },
};
type ScreenText = (typeof TEXT)["en"];

export const SCREEN_W = 640;
export const SCREEN_H = 384;

const mono: CSSProperties = { fontFamily: "var(--font-code), ui-monospace, monospace" };

function Chrome({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex h-full w-full flex-col bg-[#081022] text-[#dbe4f3]">
      <div className="flex h-7 shrink-0 items-center gap-1.5 border-b border-white/5 bg-[#0b1530] px-3">
        <span className="size-2 rounded-full bg-[#ff7a66]/80" />
        <span className="size-2 rounded-full bg-[#ffb224]/80" />
        <span className="size-2 rounded-full bg-[#2fc4b2]/80" />
        <span className="ml-3 text-[11px] text-[#98a5bd]" style={mono}>
          {title}
        </span>
      </div>
      <div className="min-h-0 flex-1">{children}</div>
    </div>
  );
}

/* 1. Web app: code on the left, the running app on the right */
const codeLines: { indent: number; parts: [string, string][] }[] = [
  { indent: 0, parts: [["#98a5bd", '[HttpGet("orders/{id}")]']] },
  { indent: 0, parts: [["#ffb224", "public async "], ["#2fc4b2", "Task<OrderDto> "], ["#eaf0f8", "Get(int id)"]] },
  { indent: 0, parts: [["#eaf0f8", "{"]] },
  { indent: 1, parts: [["#ffb224", "var "], ["#eaf0f8", "order = "], ["#ffb224", "await "], ["#eaf0f8", "_db.Orders"]] },
  { indent: 2, parts: [["#eaf0f8", ".Include(o => o.Lines)"]] },
  { indent: 2, parts: [["#eaf0f8", ".FirstAsync(o => o.Id == id);"]] },
  { indent: 1, parts: [["#ffb224", "return "], ["#eaf0f8", "order.ToDto();"]] },
  { indent: 0, parts: [["#eaf0f8", "}"]] },
];

function WebAppScreen() {
  return (
    <Chrome title="OrdersController.cs">
      <div className="grid h-full grid-cols-[1.1fr_1fr]">
        <div className="border-r border-white/5 p-4 text-[12.5px] leading-[1.75]" style={mono}>
          {codeLines.map((line, i) => (
            <div
              key={i}
              className="flex whitespace-pre"
              style={{
                paddingLeft: line.indent * 18,
                animation: `type-line 0.5s steps(24) ${0.2 + i * 0.32}s both`,
              }}
            >
              <span className="mr-3 w-4 text-right text-[#4a5878]">{i + 1}</span>
              {line.parts.map(([color, text], j) => (
                <span key={j} style={{ color }}>
                  {text}
                </span>
              ))}
            </div>
          ))}
          <span
            className="ml-7 inline-block h-4 w-2 bg-[#ffb224]"
            style={{ animation: "caret 1s steps(1) infinite" }}
          />
        </div>
        <div className="flex flex-col gap-2.5 bg-[#0a1430] p-4">
          <div className="flex items-center justify-between">
            <div className="h-2.5 w-20 rounded bg-white/70" />
            <div className="h-5 w-14 rounded bg-[#ffb224]" />
          </div>
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="flex items-center gap-3 rounded-md border border-white/5 bg-white/[0.03] p-2.5"
              style={{ animation: `rise 0.5s ease-out ${1.2 + i * 0.15}s both`, transformOrigin: "top" }}
            >
              <div className="size-7 rounded bg-[#2fc4b2]/25" />
              <div className="flex-1 space-y-1.5">
                <div className="h-2 w-3/4 rounded bg-white/60" />
                <div className="h-2 w-1/2 rounded bg-white/20" />
              </div>
              <div className="h-4 w-10 rounded-full bg-[#2fc4b2]/30" />
            </div>
          ))}
        </div>
      </div>
    </Chrome>
  );
}

/* 2. ERP dashboard */
const bars = [38, 52, 44, 61, 58, 72, 66, 81, 77, 88, 84, 95];

function ErpScreen({ t }: { t: ScreenText }) {
  return (
    <Chrome title={t.erpTitle}>
      <div className="grid h-full grid-cols-[120px_1fr]">
        <div className="space-y-2 border-r border-white/5 p-3">
          {t.erpMenu.map((m, i) => (
            <div
              key={m}
              className={`rounded px-2 py-1.5 text-[11.5px] ${i === 0 ? "bg-[#ffb224]/15 text-[#ffd27a]" : "text-[#98a5bd]"}`}
            >
              {m}
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-3 p-4">
          <div className="grid grid-cols-3 gap-2.5">
            {t.erpKpis.map((k, i) => (
              <div key={k} className="rounded-md border border-white/5 bg-white/[0.03] p-2.5">
                <div className="text-[10.5px] text-[#98a5bd]">{k}</div>
                <div
                  className="mt-2 h-2 rounded bg-[#ffb224]"
                  style={{ width: `${55 + i * 15}%`, animation: `type-line 0.8s ease-out ${0.3 + i * 0.15}s both` }}
                />
              </div>
            ))}
          </div>
          <div className="flex flex-1 items-end gap-1.5 rounded-md border border-white/5 bg-white/[0.02] p-3">
            {bars.map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-sm"
                style={{
                  height: `${h}%`,
                  background: i === bars.length - 1 ? "#ffb224" : "rgba(47,196,178,0.55)",
                  transformOrigin: "bottom",
                  animation: `rise 0.7s cubic-bezier(.22,1,.36,1) ${0.2 + i * 0.05}s both`,
                }}
              />
            ))}
          </div>
          <div className="space-y-1.5">
            {t.erpStates.map((s, i) => (
              <div key={s} className="flex items-center gap-3 text-[11px]">
                <div className="h-2 w-24 rounded bg-white/40" />
                <div className="h-2 flex-1 rounded bg-white/10" />
                <span
                  className={`rounded-full px-2 py-0.5 ${i === 0 ? "bg-[#2fc4b2]/20 text-[#7fe6d8]" : i === 1 ? "bg-[#ffb224]/15 text-[#ffd27a]" : "bg-white/10 text-[#98a5bd]"}`}
                >
                  {s}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Chrome>
  );
}

/* 3. Data migration: Cegid → Odoo with reconciliation */
const accounts = [
  ["401000", "Fournisseurs"],
  ["411000", "Clients"],
  ["512000", "Banque"],
  ["607000", "Achats"],
  ["707000", "Ventes"],
];

function MigrationScreen({ t }: { t: ScreenText }) {
  return (
    <Chrome title="migrate_cegid_to_odoo.py">
      <div className="relative grid h-full grid-cols-2 gap-10 p-4 text-[11.5px]" style={mono}>
        {(["Cegid", "Odoo Enterprise"] as const).map((side, s) => (
          <div key={side} className="flex flex-col gap-1.5">
            <div className={`mb-1 text-[11px] ${s ? "text-[#ffd27a]" : "text-[#98a5bd]"}`}>{side}</div>
            {accounts.map(([code, label], i) => (
              <div
                key={code}
                className="flex items-center justify-between rounded border border-white/5 bg-white/[0.03] px-2.5 py-1.5"
                style={s ? { animation: `rise 0.4s ease-out ${0.9 + i * 0.45}s both`, transformOrigin: "left" } : undefined}
              >
                <span className="text-[#dbe4f3]">
                  {code} <span className="text-[#98a5bd]">{label}</span>
                </span>
                {s ? (
                  <span
                    className="text-[#2fc4b2]"
                    style={{ animation: `type-line 0.2s steps(2) ${1.1 + i * 0.45}s both` }}
                  >
                    ✓
                  </span>
                ) : null}
              </div>
            ))}
          </div>
        ))}
        {accounts.map((_, i) => (
          <div
            key={i}
            className="absolute left-[calc(50%-110px)] h-1.5 w-8 rounded-full bg-[#ffb224] shadow-[0_0_12px_#ffb224]"
            style={
              {
                top: 52 + i * 33,
                "--travel": "190px",
                animation: `slide-row 1.2s ease-in-out ${0.4 + i * 0.45}s both`,
              } as CSSProperties
            }
          />
        ))}
        <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded border border-[#2fc4b2]/30 bg-[#2fc4b2]/10 px-3 py-2 text-[#7fe6d8]">
          <span>{t.reconciled}</span>
          <span style={{ animation: "pulse-dot 1.4s ease-in-out infinite" }}>● {t.match}</span>
        </div>
      </div>
    </Chrome>
  );
}

/* 4. API console */
function ApiScreen({ t }: { t: ScreenText }) {
  const lines: [string, string, number][] = [
    ["#98a5bd", "$ curl -X POST https://api.client.app/v1/invoices", 0],
    ["#98a5bd", '  -d \'{ "order": "SO-0412", "post": true }\'', 0],
    ["#2fc4b2", "HTTP/1.1 201 Created", 0],
    ["#eaf0f8", "{", 0],
    ["#ffd27a", '"id": "INV-0412",', 1],
    ["#ffd27a", '"status": "posted",', 1],
    ["#ffd27a", '"synced": ["odoo", "crm", "warehouse"]', 1],
    ["#eaf0f8", "}", 0],
  ];
  return (
    <Chrome title={t.apiTitle}>
      <div className="flex h-full flex-col p-4 text-[12.5px] leading-[1.8]" style={mono}>
        {lines.map(([color, text, indent], i) => (
          <div
            key={i}
            className="whitespace-pre"
            style={{ color, paddingLeft: indent * 18, animation: `type-line 0.45s steps(30) ${0.2 + i * 0.3}s both` }}
          >
            {text}
          </div>
        ))}
        <div className="mt-auto flex gap-2 text-[11px]">
          {["GET /orders", "POST /invoices", "PUT /stock"].map((e, i) => (
            <span
              key={e}
              className={`rounded border px-2 py-1 ${i === 1 ? "border-[#ffb224]/50 text-[#ffd27a]" : "border-white/10 text-[#98a5bd]"}`}
            >
              {e}
            </span>
          ))}
          <span className="ml-auto flex items-center gap-1.5 text-[#7fe6d8]">
            <span className="size-1.5 rounded-full bg-[#2fc4b2]" style={{ animation: "pulse-dot 1.2s infinite" }} />
            {t.live}
          </span>
        </div>
      </div>
    </Chrome>
  );
}

const SCREENS: ComponentType<{ t: ScreenText }>[] = [WebAppScreen, ErpScreen, MigrationScreen, ApiScreen];

export function MonitorScreens({ active, locale }: { active: number; locale: Locale }) {
  const t = pick(TEXT, locale);
  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden rounded-[6px] bg-[#081022] select-none"
      style={{ width: SCREEN_W, height: SCREEN_H }}
    >
      {SCREENS.map((Screen, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-500"
          style={{ opacity: i === active ? 1 : 0 }}
        >
          {/* Remount the active screen so its intro animation replays. */}
          {i === active ? <Screen key={`on-${active}`} t={t} /> : <Screen key="off" t={t} />}
        </div>
      ))}
    </div>
  );
}
