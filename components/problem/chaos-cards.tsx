/**
 * The clutter flown through in the "Before" scene: five copies of the same
 * stock file that disagree, email threads, a lock warning, sticky notes.
 * Generic examples, decorative only (the scene is aria-hidden).
 */
import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

const mono: CSSProperties = { fontFamily: "var(--font-code), ui-monospace, monospace" };

export type Chaos =
  | { kind: "sheet"; file: string; qty: string; tone: "ok" | "warn" | "bad" }
  | { kind: "mail"; subject: string; from: string; count: number }
  | { kind: "toast"; text: string }
  | { kind: "note"; text: string }
  | { kind: "chat"; text: string };

/** Same product, same cell, five different answers. */
function Sheet({ file, qty, tone }: { file: string; qty: string; tone: "ok" | "warn" | "bad" }) {
  return (
    <div className="w-[300px] overflow-hidden rounded-md bg-white text-[#2b2f36] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)]">
      <div className="flex h-7 items-center gap-2 bg-[#1f6e43] px-2.5 text-[11px] text-white">
        <span className="rounded-sm bg-white/20 px-1 text-[10px] font-bold">X</span>
        <span className="truncate" style={mono}>
          {file}
        </span>
      </div>
      <div className="grid grid-cols-[1.4fr_0.8fr_1fr] text-[11px]" style={mono}>
        {["Produit", "Qté", "MAJ"].map((h) => (
          <span key={h} className="border-r border-b border-[#d5d9de] bg-[#f3f4f6] px-2 py-1 font-semibold">
            {h}
          </span>
        ))}
        <span className="border-r border-b border-[#e2e5e9] px-2 py-1">Chaise chêne</span>
        <span
          className={cn(
            "border-r border-b border-[#e2e5e9] px-2 py-1 font-bold",
            tone === "bad" && "bg-[#ffd9d3] text-[#b3261e]",
            tone === "warn" && "bg-[#fff1c2] text-[#8a5a00]",
          )}
        >
          {qty}
        </span>
        <span className="border-b border-[#e2e5e9] px-2 py-1 text-[#8a9099]">??/??</span>
        <span className="border-r border-b border-[#e2e5e9] px-2 py-1">Table 160</span>
        <span className="border-r border-b border-[#e2e5e9] px-2 py-1">3</span>
        <span className="border-b border-[#e2e5e9] px-2 py-1 text-[#8a9099]">lundi</span>
      </div>
    </div>
  );
}

function Mail({ subject, from, count }: { subject: string; from: string; count: number }) {
  return (
    <div className="w-[290px] rounded-lg border border-white/10 bg-[#101a33] p-3 text-[12px] text-[#dbe4f3] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)]">
      <div className="flex items-center justify-between text-[11px] text-[#98a5bd]">
        <span>{from}</span>
        <span className="rounded-full bg-[#ff7a66]/20 px-1.5 text-[#ffb1a5]">{count}</span>
      </div>
      <p className="mt-1.5 truncate font-semibold">{subject}</p>
      <div className="mt-2 space-y-1">
        <div className="h-1.5 w-full rounded bg-white/15" />
        <div className="h-1.5 w-2/3 rounded bg-white/10" />
      </div>
    </div>
  );
}

function Toast({ text }: { text: string }) {
  return (
    <div className="flex w-[300px] items-center gap-2.5 rounded-lg border border-[#ff7a66]/40 bg-[#2a1416] px-3 py-2.5 text-[12px] text-[#ffc4ba] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)]">
      <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[#ff7a66] text-[11px] font-bold text-[#2a1416]">!</span>
      {text}
    </div>
  );
}

function Note({ text }: { text: string }) {
  return (
    <div className="w-[170px] bg-[#ffe98a] p-3 text-[13px] leading-snug font-medium text-[#4a3d05] shadow-[0_20px_40px_-14px_rgba(0,0,0,0.7)]">
      {text}
    </div>
  );
}

function Chat({ text }: { text: string }) {
  return (
    <div className="max-w-[240px] rounded-2xl rounded-bl-sm bg-[#1d6b5f] px-3.5 py-2 text-[13px] text-white shadow-[0_20px_40px_-14px_rgba(0,0,0,0.7)]">
      {text}
    </div>
  );
}

export function ChaosCard({ item }: { item: Chaos }) {
  switch (item.kind) {
    case "sheet":
      return <Sheet {...item} />;
    case "mail":
      return <Mail {...item} />;
    case "toast":
      return <Toast {...item} />;
    case "note":
      return <Note {...item} />;
    case "chat":
      return <Chat {...item} />;
  }
}

/** Items with their place in space: x/y in px from the centre, z in px (negative = far). */
export const CHAOS: { item: Chaos; x: number; y: number; z: number; ry: number; rz: number }[] = [
  { item: { kind: "sheet", file: "stock_v3.xlsx", qty: "14", tone: "ok" }, x: -470, y: -170, z: -300, ry: 18, rz: -4 },
  { item: { kind: "note", text: "Ne pas toucher l'onglet 2 !" }, x: 430, y: 170, z: -450, ry: -14, rz: 6 },
  { item: { kind: "sheet", file: "stock_v3_FINAL.xlsx", qty: "12", tone: "warn" }, x: 380, y: -210, z: -750, ry: -16, rz: 3 },
  { item: { kind: "mail", subject: "RE: RE: TR: commande urgente", from: "Commercial", count: 7 }, x: -420, y: 200, z: -900, ry: 14, rz: -2 },
  { item: { kind: "toast", text: "Fichier verrouillé par un autre utilisateur" }, x: 60, y: 260, z: -1150, ry: 0, rz: 0 },
  { item: { kind: "sheet", file: "stock_v3_FINAL (2).xlsx", qty: "17", tone: "warn" }, x: -520, y: -40, z: -1350, ry: 20, rz: 2 },
  { item: { kind: "chat", text: "Tu as la dernière version du fichier ?" }, x: 470, y: 40, z: -1500, ry: -18, rz: -3 },
  { item: { kind: "mail", subject: "Facture en double ?", from: "Comptabilité", count: 3 }, x: 330, y: -260, z: -1750, ry: -12, rz: 2 },
  { item: { kind: "sheet", file: "stock_v4_NE_PAS_MODIFIER.xlsx", qty: "#REF!", tone: "bad" }, x: -360, y: 230, z: -1950, ry: 15, rz: -5 },
  { item: { kind: "note", text: "Ressaisir les commandes de lundi" }, x: -560, y: -230, z: -2200, ry: 22, rz: -7 },
  { item: { kind: "sheet", file: "stock_v3_FINAL - Copie.xlsx", qty: "14 ?", tone: "bad" }, x: 440, y: 190, z: -2400, ry: -20, rz: 4 },
  { item: { kind: "toast", text: "Liens externes introuvables" }, x: -80, y: -290, z: -2600, ry: 0, rz: 0 },
];
