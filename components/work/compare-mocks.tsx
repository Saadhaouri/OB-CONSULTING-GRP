/**
 * Illustrated "before" (spreadsheets, exports, paper) and "after" (one app)
 * screens for each project, drawn on a fixed 720×450 canvas.
 * Decorative and aria-hidden: the project text next to them says the same.
 * These are illustrations, not screenshots of client software, so they carry
 * no figures or results (KPI values are bars, row data is generic).
 */
import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import type { Localized } from "@/content/i18n";

export const MOCK_W = 720;
export const MOCK_H = 450;

const mono: CSSProperties = { fontFamily: "var(--font-code), ui-monospace, monospace" };

type Before = {
  file: string;
  tabs: string[];
  cols: string[];
  rows: string[][];
  /** [row, col] cells shown as problems (red) */
  bad: [number, number][];
  /** Paper notes pinned over the sheet */
  notes?: string[];
};
type After = {
  app: string;
  menu: string[];
  kpis: string[];
  cols: string[];
  rows: string[][];
  /** Index of the status column, rendered as pills */
  status: number;
};

export const MOCKS: Record<string, { before: Before; after: Localized<After> }> = {
  "optique-management": {
    before: {
      file: "clients_2024_FINAL.xlsx",
      tabs: ["Clients", "Ordonnances", "Montures", "Clients (old)"],
      cols: ["Client", "OD", "OG", "Monture", "Statut"],
      rows: [
        ["Client 0142", "-1.25", "-1.00", "M-208", "commandé?"],
        ["Client 0143", "", "+0.75", "", "à rappeler"],
        ["Client 0142", "-1.25", "-1.00", "M-208", "livré"],
        ["Client 0151", "-2.00", "-2.25", "M-117", ""],
        ["Client 0156", "+1.50", "", "M-090", "?"],
        ["Client 0160", "-0.50", "-0.75", "M-301", "commandé"],
      ],
      bad: [[1, 1], [1, 3], [2, 0], [4, 2], [4, 4]],
      notes: ["Ordonnance à saisir", "Monture en retard?"],
    },
    after: {
      en: {
        app: "Optique Management",
        menu: ["Customers", "Prescriptions", "Frames", "Orders", "Sales"],
        kpis: ["Orders ready", "Frames in stock", "Appointments"],
        cols: ["Customer", "Prescription", "Frame", "Status"],
        rows: [
          ["Customer 0142", "OD -1.25 / OG -1.00", "M-208", "Ready"],
          ["Customer 0143", "OD -0.50 / OG +0.75", "M-115", "In lab"],
          ["Customer 0151", "OD -2.00 / OG -2.25", "M-117", "Ordered"],
          ["Customer 0156", "OD +1.50 / OG +1.25", "M-090", "Ready"],
          ["Customer 0160", "OD -0.50 / OG -0.75", "M-301", "In lab"],
        ],
        status: 3,
      },
      fr: {
        app: "Optique Management",
        menu: ["Clients", "Ordonnances", "Montures", "Commandes", "Ventes"],
        kpis: ["Commandes prêtes", "Montures en stock", "Rendez-vous"],
        cols: ["Client", "Ordonnance", "Monture", "Statut"],
        rows: [
          ["Client 0142", "OD -1.25 / OG -1.00", "M-208", "Prête"],
          ["Client 0143", "OD -0.50 / OG +0.75", "M-115", "Au labo"],
          ["Client 0151", "OD -2.00 / OG -2.25", "M-117", "Commandée"],
          ["Client 0156", "OD +1.50 / OG +1.25", "M-090", "Prête"],
          ["Client 0160", "OD -0.50 / OG -0.75", "M-301", "Au labo"],
        ],
        status: 3,
      },
    },
  },
  betypara: {
    before: {
      file: "stock_para_v7.xlsx",
      tabs: ["Stock", "Commandes fournisseurs", "Péremptions"],
      cols: ["Produit", "Lot", "Péremption", "Qté", "Fournisseur"],
      rows: [
        ["Crème solaire 50", "L2207", "03/2025", "14", "Fourn. A"],
        ["Sérum hydratant", "L1984", "11/2024", "3", ""],
        ["Gel nettoyant", "L2311", "", "22", "Fourn. B"],
        ["Baume lèvres", "L2040", "01/2025", "0", "Fourn. A"],
        ["Shampooing doux", "L2402", "09/2026", "37", "Fourn. C"],
        ["Crème mains", "L1901", "08/2024", "6", "?"],
      ],
      bad: [[1, 2], [2, 2], [3, 3], [5, 2], [5, 4], [1, 4]],
    },
    after: {
      en: {
        app: "BetyPara",
        menu: ["Products", "Stock", "Expiry", "Purchasing", "Sales"],
        kpis: ["Expiring soon", "To reorder", "Sales today"],
        cols: ["Product", "Batch", "Expiry", "Status"],
        rows: [
          ["Sunscreen SPF50", "L2207", "2025-03", "Expiring"],
          ["Hydrating serum", "L1984", "2024-11", "Reorder"],
          ["Cleansing gel", "L2311", "2026-02", "OK"],
          ["Lip balm", "L2040", "2025-01", "Reorder"],
          ["Gentle shampoo", "L2402", "2026-09", "OK"],
        ],
        status: 3,
      },
      fr: {
        app: "BetyPara",
        menu: ["Produits", "Stock", "Péremptions", "Achats", "Ventes"],
        kpis: ["Péremption proche", "À commander", "Ventes du jour"],
        cols: ["Produit", "Lot", "Péremption", "Statut"],
        rows: [
          ["Crème solaire SPF50", "L2207", "2025-03", "Expire bientôt"],
          ["Sérum hydratant", "L1984", "2024-11", "À commander"],
          ["Gel nettoyant", "L2311", "2026-02", "OK"],
          ["Baume lèvres", "L2040", "2025-01", "À commander"],
          ["Shampooing doux", "L2402", "2026-09", "OK"],
        ],
        status: 3,
      },
    },
  },
  emeuble: {
    before: {
      file: "commandes_2024 (2).xlsx",
      tabs: ["Commandes", "Stock", "Factures", "Commandes (2)"],
      cols: ["N°", "Client", "Article", "Qté", "Facturé ?"],
      rows: [
        ["C-1021", "Client 88", "Table chêne", "1", "oui"],
        ["C-1022", "Client 91", "Chaise x4", "4", ""],
        ["C-1022", "Client 91", "Chaise x4", "4", "non"],
        ["C-1023", "Client 12", "Buffet", "", "?"],
        ["C-1025", "Client 40", "Canapé 3p", "1", "oui"],
        ["C-1026", "Client 77", "Lit 160", "1", ""],
      ],
      bad: [[2, 0], [1, 4], [3, 3], [3, 4], [5, 4]],
      notes: ["Voir l'autre fichier"],
    },
    after: {
      en: {
        app: "Emeuble",
        menu: ["Orders", "Stock", "Deliveries", "Invoices", "Customers"],
        kpis: ["Open orders", "To deliver", "To invoice"],
        cols: ["Order", "Item", "Delivery", "Invoice"],
        rows: [
          ["C-1021", "Oak table", "Delivered", "Paid"],
          ["C-1022", "Chairs x4", "Scheduled", "Sent"],
          ["C-1023", "Sideboard", "In stock", "Draft"],
          ["C-1025", "3-seat sofa", "Delivered", "Paid"],
          ["C-1026", "Bed 160", "Ordered", "Draft"],
        ],
        status: 3,
      },
      fr: {
        app: "Emeuble",
        menu: ["Commandes", "Stock", "Livraisons", "Factures", "Clients"],
        kpis: ["Commandes ouvertes", "À livrer", "À facturer"],
        cols: ["Commande", "Article", "Livraison", "Facture"],
        rows: [
          ["C-1021", "Table chêne", "Livrée", "Payée"],
          ["C-1022", "Chaises x4", "Planifiée", "Envoyée"],
          ["C-1023", "Buffet", "En stock", "Brouillon"],
          ["C-1025", "Canapé 3 places", "Livrée", "Payée"],
          ["C-1026", "Lit 160", "Commandée", "Brouillon"],
        ],
        status: 3,
      },
    },
  },
  "odoo-migration": {
    before: {
      file: "Export_Cegid_2019-2024.csv",
      tabs: ["Export_Cegid_2019-2024"],
      cols: ["Compte", "Libellé", "Débit", "Crédit", "Pointé"],
      rows: [
        ["401000", "Fournisseurs", "", "248310.00", "N"],
        ["411000", "Clients", "386420.50", "", ""],
        ["411000", "CLIENTS", "18240.00", "", "N"],
        ["445660", "TVA déd.", "52118.40", "", "O"],
        ["512000", "Banque", "174905.75", "", "?"],
        ["607000", "Achats", "291644.20", "", "O"],
      ],
      bad: [[2, 1], [2, 2], [0, 4], [1, 4], [4, 4]],
    },
    after: {
      en: {
        app: "Odoo 17 · Accounting",
        menu: ["Dashboard", "Journal entries", "Partners", "Reconcile", "Reports"],
        kpis: ["Accounts migrated", "Entries checked", "Difference"],
        cols: ["Account", "Label", "Balance", "Check"],
        rows: [
          ["401000", "Suppliers", "248,310.00", "Matched"],
          ["411000", "Customers", "386,420.50", "Matched"],
          ["445660", "Deductible VAT", "52,118.40", "Matched"],
          ["512000", "Bank", "174,905.75", "Matched"],
          ["607000", "Purchases", "291,644.20", "Matched"],
        ],
        status: 3,
      },
      fr: {
        app: "Odoo 17 · Comptabilité",
        menu: ["Tableau de bord", "Écritures", "Partenaires", "Lettrage", "Rapports"],
        kpis: ["Comptes migrés", "Écritures vérifiées", "Écart"],
        cols: ["Compte", "Libellé", "Solde", "Contrôle"],
        rows: [
          ["401000", "Fournisseurs", "248 310,00", "Rapproché"],
          ["411000", "Clients", "386 420,50", "Rapproché"],
          ["445660", "TVA déductible", "52 118,40", "Rapproché"],
          ["512000", "Banque", "174 905,75", "Rapproché"],
          ["607000", "Achats", "291 644,20", "Rapproché"],
        ],
        status: 3,
      },
    },
  },
};

const statusTone = (s: string) =>
  /ready|ok|paid|delivered|matched|prête|payée|livrée|rapproché/i.test(s)
    ? "bg-[#2fc4b2]/20 text-[#7fe6d8]"
    : /expir|reorder|à commander/i.test(s)
      ? "bg-[#ff7a66]/15 text-[#ffb1a5]"
      : "bg-[#ffb224]/15 text-[#ffd27a]";

/** Old way: a crowded spreadsheet with problem cells and paper notes. */
export function BeforeMock({ data }: { data: Before }) {
  const bad = new Set(data.bad.map(([r, c]) => `${r}:${c}`));
  return (
    <div className="absolute inset-0 flex flex-col bg-[#e9ecef] text-[#2b2f36]">
      {/* Title bar */}
      <div className="flex h-8 items-center gap-2 bg-[#1f6e43] px-3 text-[12px] text-white">
        <span className="rounded-sm bg-white/20 px-1.5 font-bold">X</span>
        <span style={mono}>{data.file}</span>
        <span className="ml-auto text-white/70">Lecture seule</span>
      </div>
      {/* Formula bar */}
      <div className="flex h-7 items-center gap-2 border-b border-[#c8ccd2] bg-white px-2 text-[11px] text-[#5b616b]" style={mono}>
        <span className="w-10 border-r border-[#c8ccd2]">E4</span>
        <span>=SI(ESTVIDE(D4);&quot;?&quot;;D4)</span>
      </div>
      {/* Grid */}
      <div className="relative flex-1 overflow-hidden bg-white text-[12px]">
        <div className="grid" style={{ gridTemplateColumns: `34px repeat(${data.cols.length}, 1fr)` }}>
          <div className="h-7 border-r border-b border-[#d5d9de] bg-[#f3f4f6]" />
          {data.cols.map((c, i) => (
            <div key={c} className="flex h-7 items-center border-r border-b border-[#d5d9de] bg-[#f3f4f6] px-2 font-semibold text-[#3c424b]">
              <span className="mr-1.5 text-[10px] text-[#8a9099]">{String.fromCharCode(65 + i)}</span>
              {c}
            </div>
          ))}
          {data.rows.map((row, r) => (
            <div key={r} className="contents">
              <div className="flex h-8 items-center justify-center border-r border-b border-[#d5d9de] bg-[#f3f4f6] text-[10px] text-[#8a9099]">
                {r + 2}
              </div>
              {row.map((cell, c) => (
                <div
                  key={c}
                  className={cn(
                    "flex h-8 items-center truncate border-r border-b border-[#e2e5e9] px-2",
                    bad.has(`${r}:${c}`) && "bg-[#ffd9d3] text-[#b3261e] ring-1 ring-[#e5533d] ring-inset",
                  )}
                  style={mono}
                >
                  {cell || (bad.has(`${r}:${c}`) ? "#N/A" : "")}
                </div>
              ))}
            </div>
          ))}
        </div>
        {/* Paper notes */}
        {data.notes?.map((n, i) => (
          <div
            key={n}
            className="absolute w-36 bg-[#ffe98a] p-2.5 text-[12px] leading-snug font-medium text-[#4a3d05] shadow-[0_8px_18px_-8px_rgba(0,0,0,0.45)]"
            style={{ right: 24 + i * 150, bottom: 46 + (i % 2) * 34, transform: `rotate(${i % 2 ? 5 : -4}deg)` }}
          >
            {n}
          </div>
        ))}
      </div>
      {/* Sheet tabs */}
      <div className="flex h-8 items-end gap-0.5 border-t border-[#c8ccd2] bg-[#e9ecef] px-2 text-[11px]">
        {data.tabs.map((t, i) => (
          <span key={t} className={cn("rounded-t px-3 py-1", i === 0 ? "bg-white font-semibold text-[#1f6e43]" : "text-[#5b616b]")}>
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

/** New way: one app with the same data, validated. */
export function AfterMock({ data, newLabel }: { data: After; newLabel: string }) {
  return (
    <div className="absolute inset-0 grid grid-cols-[150px_1fr] bg-[#081022] text-[#dbe4f3]">
      <div className="border-r border-white/5 bg-[#0b1530] p-3">
        <div className="mb-5 flex items-center gap-2">
          <span className="size-6 rounded-md bg-[#ffb224]" />
          <span className="truncate text-[12px] font-semibold">{data.app}</span>
        </div>
        <div className="space-y-1 text-[12px]">
          {data.menu.map((m, i) => (
            <div key={m} className={cn("rounded-md px-2.5 py-1.5", i === 0 ? "bg-[#ffb224]/15 text-[#ffd27a]" : "text-[#98a5bd]")}>
              {m}
            </div>
          ))}
        </div>
      </div>
      <div className="flex min-w-0 flex-col gap-3 p-4">
        <div className="flex items-center justify-between">
          <span className="text-[15px] font-semibold">{data.menu[0]}</span>
          <span className="rounded-full bg-[#ffb224] px-3 py-1 text-[11px] font-semibold text-[#1a1204]">+ {newLabel}</span>
        </div>
        <div className="grid grid-cols-3 gap-2.5">
          {data.kpis.map((k, i) => (
            <div key={k} className="rounded-lg border border-white/5 bg-white/[0.04] p-3">
              <div className="text-[11px] text-[#98a5bd]">{k}</div>
              <div className="mt-2.5 h-2 rounded-full bg-white/10">
                <div className={cn("h-full rounded-full", i === 2 ? "bg-[#ffb224]" : "bg-[#2fc4b2]/70")} style={{ width: `${45 + i * 17}%` }} />
              </div>
            </div>
          ))}
        </div>
        <div className="flex-1 overflow-hidden rounded-lg border border-white/5 bg-white/[0.02] text-[12px]">
          <div className="grid border-b border-white/5 bg-white/[0.03] px-3 py-2 text-[11px] text-[#98a5bd]" style={{ gridTemplateColumns: `1.2fr 1.4fr 1fr 0.9fr` }}>
            {data.cols.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
          {data.rows.map((row, r) => (
            <div
              key={r}
              className="grid items-center border-b border-white/[0.04] px-3 py-2"
              style={{ gridTemplateColumns: `1.2fr 1.4fr 1fr 0.9fr` }}
            >
              {row.map((cell, c) =>
                c === data.status ? (
                  <span key={c} className={cn("w-fit rounded-full px-2 py-0.5 text-[11px]", statusTone(cell))}>
                    {cell}
                  </span>
                ) : (
                  <span key={c} className={cn("truncate pr-2", c === 0 ? "text-[#eaf0f8]" : "text-[#b6c1d6]")} style={c > 0 ? mono : undefined}>
                    {cell}
                  </span>
                ),
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
