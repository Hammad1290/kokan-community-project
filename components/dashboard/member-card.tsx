"use client";

import { useEffect, useId, useLayoutEffect, useRef } from "react";
import type { CSSProperties, ReactNode } from "react";
import { Poppins, Noto_Sans_Arabic } from "next/font/google";
import { jsPDF } from "jspdf";
import { community } from "@/lib/dashboard/config";
import { formatDateSafe } from "./ui";

/* ------------------------------------------------------------------ */
/*  Font                                                               */
/* ------------------------------------------------------------------ */

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});
const urduFont = Noto_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["500", "600"],
  display: "swap",
});
const FONT = poppins.style.fontFamily;
const URDU_FONT = urduFont.style.fontFamily;
const HONORARY_MEMBER_URDU = "اعزازی ممبر";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

export interface MemberCardData {
  number?: string | null;
  expiry?: string | null;
  issuedAt?: string | null;
  blocked?: boolean;
  profile?: {
    fullName?: string | null;
    surName?: string | null;
    branch?: string | null;
    bloodGroup?: string | null;
    notAMember?: boolean;
    photo?: string | null;
  } | null;
}

/* ------------------------------------------------------------------ */
/*  Card size & static texts                                           */
/* ------------------------------------------------------------------ */

/** ISO/IEC 7810 ID-1 ("ATM card" / CR80): 85.60 mm x 53.98 mm (3.370 in x 2.125 in). */
const CARD_W_MM = 85.6;
const CARD_H_MM = 53.98;

/** Design grid: 856 x 540 units (1 unit = 0.1 mm). Every size below is in these units. */
const DW = 856;
const DH = 540;

const FOUNDATION_NAME = "Kokan Help Foundation";

/** Label printed on the front of every card above the card holder's name. */
const CARD_FRONT_TITLE = "MEMBERSHIP CARD";

const NOTES = [
  "Card is valid only before the expiry date.",
/*   "Misuse or sharing will cancel this card.", */
  "If found, return to Kokan Help Foundation office.",
];

/** Shared card holder name typography so front and back match (fits 27+ letters comfortably). */
const HOLDER_NAME_SIZE = 38;
const HOLDER_NAME_MIN = 20;
const HOLDER_NAME_LINE_HEIGHT = 48;

/** Size of the "Card Holder" / "Valid Thru" labels on the back. */
const LABEL = 22;

const NAVY = "#0d2468";
const EMBOSS = (k: (n: number) => string) =>
  `0 ${k(1)} 0 rgba(255,255,255,.8), 0 ${k(-1)} ${k(1)} rgba(0,0,0,.25)`;

/* ------------------------------------------------------------------ */
/*  Card artwork (exact SVG from the approved HTML design)             */
/* ------------------------------------------------------------------ */

/** "__P__" is replaced with a unique prefix so several cards can share one page. */
const FRONT_BG = `
<defs>
<linearGradient id="__P__nv" x1="0" y1="0" x2="1" y2="1">
<stop offset="0" stop-color="#061640"/><stop offset=".55" stop-color="#0a2670"/><stop offset="1" stop-color="#0b2f8a"/>
</linearGradient>
<radialGradient id="__P__gl" cx="720" cy="90" r="320" gradientUnits="userSpaceOnUse">
<stop offset="0" stop-color="#3a78ea" stop-opacity=".75"/><stop offset="1" stop-color="#3a78ea" stop-opacity="0"/>
</radialGradient>
<linearGradient id="__P__mt" x1="0" y1="0" x2="1" y2="1">
<stop offset="0" stop-color="#d4d7dc"/><stop offset=".25" stop-color="#f6f7f9"/><stop offset=".5" stop-color="#c3c7ce"/>
<stop offset=".75" stop-color="#eef0f2"/><stop offset="1" stop-color="#b8bcc4"/>
</linearGradient>
<linearGradient id="__P__rb" x1="0" y1="0" x2="856" y2="0" gradientUnits="userSpaceOnUse">
<stop offset="0" stop-color="#8d939c"/><stop offset=".25" stop-color="#ffffff"/><stop offset=".55" stop-color="#aab0b8"/>
<stop offset=".8" stop-color="#ffffff"/><stop offset="1" stop-color="#c3c7cd"/>
</linearGradient>
<filter id="__P__br" x="0" y="0" width="100%" height="100%">
<feTurbulence type="fractalNoise" baseFrequency="0.004 0.7" numOctaves="2" seed="4"/>
<feColorMatrix type="matrix" values="0 0 0 0 .45  0 0 0 0 .47  0 0 0 0 .52  0 0 0 -1.4 1.05"/>
</filter>
<filter id="__P__bl"><feGaussianBlur stdDeviation="5"/></filter>
<clipPath id="__P__cTop"><path d="M600,0 H856 V118 C800,74 705,26 600,0 Z"/></clipPath>
<clipPath id="__P__cBot"><path d="M0,392 C190,352 360,336 520,370 C650,398 760,388 856,346 V540 H0 Z"/></clipPath>
</defs>
<rect width="856" height="540" fill="url(#__P__nv)"/>
<rect width="856" height="540" fill="url(#__P__gl)"/>
<path d="M592,-4 C690,20 790,66 862,128" fill="none" stroke="#4a86f0" stroke-width="14" opacity=".55" filter="url(#__P__bl)"/>
<path d="M600,0 H856 V118 C800,74 705,26 600,0 Z" fill="url(#__P__mt)"/>
<g clip-path="url(#__P__cTop)"><rect width="856" height="200" filter="url(#__P__br)" opacity=".5"/></g>
<path d="M606,0 C706,26 800,74 856,118" fill="none" stroke="#fff" stroke-width="2.5"/>
<path d="M0,404 C190,364 360,348 520,382 C650,410 760,400 856,358" fill="none" stroke="#1b3a8a" stroke-width="12" opacity=".35" filter="url(#__P__bl)"/>
<path d="M0,392 C190,352 360,336 520,370 C650,398 760,388 856,346 V540 H0 Z" fill="url(#__P__mt)"/>
<g clip-path="url(#__P__cBot)"><rect width="856" height="540" filter="url(#__P__br)" opacity=".55"/></g>
<path d="M0,392 C190,352 360,336 520,370 C650,398 760,388 856,346" fill="none" stroke="url(#__P__rb)" stroke-width="9"/>
<path d="M0,386 C190,346 360,330 520,364 C650,392 760,382 856,340" fill="none" stroke="#fff" stroke-width="2"/>
`;

const BACK_BG = `
<defs>
<linearGradient id="__P__nv2" x1="0" y1="0" x2="1" y2="1">
<stop offset="0" stop-color="#061640"/><stop offset=".5" stop-color="#0a2670"/><stop offset="1" stop-color="#071d58"/>
</linearGradient>
<radialGradient id="__P__gl2" cx="150" cy="470" r="360" gradientUnits="userSpaceOnUse">
<stop offset="0" stop-color="#2f6be0" stop-opacity=".6"/><stop offset="1" stop-color="#2f6be0" stop-opacity="0"/>
</radialGradient>
<linearGradient id="__P__mt2" x1="0" y1="0" x2="1" y2="1">
<stop offset="0" stop-color="#d4d7dc"/><stop offset=".25" stop-color="#f6f7f9"/><stop offset=".5" stop-color="#c3c7ce"/>
<stop offset=".75" stop-color="#eef0f2"/><stop offset="1" stop-color="#b8bcc4"/>
</linearGradient>
<linearGradient id="__P__mtV" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#fafbfc"/><stop offset=".5" stop-color="#d3d6db"/><stop offset="1" stop-color="#b9bdc5"/>
</linearGradient>
<linearGradient id="__P__rb2" x1="0" y1="0" x2="856" y2="0" gradientUnits="userSpaceOnUse">
<stop offset="0" stop-color="#8d939c"/><stop offset=".25" stop-color="#fff"/><stop offset=".55" stop-color="#aab0b8"/>
<stop offset=".8" stop-color="#fff"/><stop offset="1" stop-color="#c3c7cd"/>
</linearGradient>
<filter id="__P__br2" x="0" y="0" width="100%" height="100%">
<feTurbulence type="fractalNoise" baseFrequency="0.004 0.7" numOctaves="2" seed="9"/>
<feColorMatrix type="matrix" values="0 0 0 0 .45  0 0 0 0 .47  0 0 0 0 .52  0 0 0 -1.4 1.05"/>
</filter>
<filter id="__P__bl2"><feGaussianBlur stdDeviation="5"/></filter>
<clipPath id="__P__cTop2"><path d="M0,0 H856 V52 C700,86 520,76 360,50 C220,28 100,34 0,64 Z"/></clipPath>
<clipPath id="__P__cPlate"><rect x="40" y="112" width="776" height="112" rx="16"/></clipPath>
</defs>
<rect width="856" height="540" fill="url(#__P__nv2)"/>
<rect width="856" height="540" fill="url(#__P__gl2)"/>
<path d="M0,76 C100,46 220,40 360,62 C520,88 700,98 856,64" fill="none" stroke="#1b3a8a" stroke-width="12" opacity=".35" filter="url(#__P__bl2)"/>
<path d="M0,0 H856 V52 C700,86 520,76 360,50 C220,28 100,34 0,64 Z" fill="url(#__P__mt2)"/>
<g clip-path="url(#__P__cTop2)"><rect width="856" height="140" filter="url(#__P__br2)" opacity=".55"/></g>
<path d="M0,64 C100,34 220,28 360,50 C520,76 700,86 856,52" fill="none" stroke="url(#__P__rb2)" stroke-width="8"/>
<path d="M0,58 C100,28 220,22 360,44 C520,70 700,80 856,46" fill="none" stroke="#fff" stroke-width="2"/>
<rect x="40" y="118" width="776" height="112" rx="16" fill="#000" opacity=".35" filter="url(#__P__bl2)"/>
<rect x="40" y="112" width="776" height="112" rx="16" fill="url(#__P__mtV)"/>
<g clip-path="url(#__P__cPlate)"><rect x="40" y="112" width="776" height="112" filter="url(#__P__br2)" opacity=".5"/></g>
<rect x="40.5" y="112.5" width="775" height="111" rx="15.5" fill="none" stroke="#fff" stroke-opacity=".85"/>
<rect x="40" y="394" width="776" height="2" fill="url(#__P__rb2)" opacity=".9"/>
`;

const BORDER_RECT = `<rect x="1" y="1" width="854" height="538" rx="30.8" fill="none" stroke="#8b9099" stroke-width="2"/>`;

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

/** Design units -> container-relative length, so the whole card scales with its width. */
const u = (n: number) => `${((n * 100) / DW).toFixed(4)}cqw`;

const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

function formatExpiry(v?: string | null): string {
  if (!v) return "—";
  const iso = /^(\d{4})-(\d{2})/.exec(v);
  if (iso) return `${iso[2]} / ${iso[1]}`;
  const d = new Date(v);
  if (!Number.isNaN(d.getTime())) {
    return `${String(d.getMonth() + 1).padStart(2, "0")} / ${d.getFullYear()}`;
  }
  return formatDateSafe(v, true);
}

/** "KCP-148847539" -> "KCP 148 847 539" (prefix, then digits in groups of three). */
function formatCardNumber(raw: string): string {
  const compact = raw.replace(/[\s-]+/g, "");
  const m = /^([A-Za-z]+)(\d+)$/.exec(compact);
  if (m) return `${m[1]} ${m[2].replace(/(\d{3})(?=\d)/g, "$1 ")}`;
  return compact.replace(/(.{3})(?=.)/g, "$1 ");
}

function getFields(card: MemberCardData) {
  const first = card?.profile?.fullName?.trim() || "";
  const last = card?.profile?.surName?.trim() || "";
  const rawNumber = card?.number || `${community.cardPrefix}-000000000`;
  return {
    name: (`${first} ${last}`.trim() || "MEMBER").toUpperCase(),
    notAMember: Boolean(card?.profile?.notAMember),
    rawNumber,
    number: formatCardNumber(rawNumber),
    expiry: formatExpiry(card?.expiry),
  };
}

/* ------------------------------------------------------------------ */
/*  On-screen building blocks                                          */
/* ------------------------------------------------------------------ */

function CardShell({ children }: { children: ReactNode }) {
  return (
    <div
      style={{ containerType: "inline-size", width: "100%" } as CSSProperties}
    >
      <div
        data-card-root=""
        className={poppins.className}
        style={{
          position: "relative",
          width: "100%",
          aspectRatio: `${CARD_W_MM} / ${CARD_H_MM}`,
          borderRadius: u(31.8),
          overflow: "hidden",
          boxShadow: `0 ${u(12)} ${u(32)} rgba(0,0,0,.38)`,
          userSelect: "none",
          boxSizing: "border-box",
        }}
      >
        {children}
      </div>
    </div>
  );
}

function CardBackground({ html }: { html: string }) {
  const p = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <svg
      viewBox={`0 0 ${DW} ${DH}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      dangerouslySetInnerHTML={{ __html: html.split("__P__").join(p) + BORDER_RECT }}
    />
  );
}

/**
 * One line of text that starts at `size` and shrinks automatically
 * so it never gets wider than `maxWidth` (design units).
 */
function FitText({
  text,
  size,
  min = 18,
  maxWidth,
  lineHeight,
  style,
}: {
  text: string;
  size: number;
  min?: number;
  maxWidth: number;
  lineHeight: number;
  style?: CSSProperties;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const spanRef = useRef<HTMLSpanElement>(null);

  useIsoLayoutEffect(() => {
    const row = rowRef.current;
    const span = spanRef.current;
    if (!row || !span) return;

    const fit = () => {
      if (!row.isConnected) return;
      const root = row.closest<HTMLElement>("[data-card-root]");
      const rootW = root?.getBoundingClientRect().width || 0;
      if (!rootW) return;
      row.style.fontSize = u(size);
      const natural = span.getBoundingClientRect().width;
      const limit = (maxWidth / DW) * rootW;
      const next =
        natural > limit
          ? Math.max(min, Math.floor(size * (limit / natural) * 10) / 10)
          : size;
      row.style.fontSize = u(next);
    };

    fit();
    document.fonts?.ready.then(fit);
    document.fonts?.addEventListener?.("loadingdone", fit);
    return () => document.fonts?.removeEventListener?.("loadingdone", fit);
  }, [text, size, min, maxWidth]);

  return (
    <div
      ref={rowRef}
      style={{
        fontSize: u(size),
        lineHeight: u(lineHeight),
        height: u(lineHeight),
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      <span ref={spanRef}>{text}</span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Card view (front + back)                                           */
/* ------------------------------------------------------------------ */

/**
 * Member card, front and back, ISO 85.60 x 53.98 mm.
 * The card is fluid: it scales to the width of its parent and keeps the exact card ratio.
 */
export function MemberCardView({ card }: { card: MemberCardData }) {
  const f = getFields(card);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
      {/* ============================ FRONT ============================ */}
      <CardShell>
        <CardBackground html={FRONT_BG} />

        {/* logo: fills the whole circle, no ring / white edge */}
        <div
          style={{
            position: "absolute",
            left: u(44),
            top: u(76),
            width: u(200),
            height: u(200),
            boxSizing: "border-box",
            borderRadius: "50%",
            overflow: "hidden",
            boxShadow: `0 ${u(6)} ${u(16)} rgba(0,0,0,.45)`,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={community.logo}
            alt={community.shortName}
            draggable={false}
            style={{
              display: "block",
              width: "100%",
              height: "100%",
              borderRadius: "50%",
              objectFit: "contain",
            }}
          />
        </div>

        {/* community + foundation names */}
        <div
          style={{ position: "absolute", left: u(274), top: u(112), width: u(540) }}
        >
          <FitText
            text={community.name}
            size={50}
            min={22}
            maxWidth={540}
            lineHeight={58}
            style={{
              color: "#fff",
              fontWeight: 600,
              textShadow: `0 ${u(3)} ${u(6)} rgba(0,0,0,.45)`,
            }}
          />
          <div
            style={{
              marginTop: u(12),
              width: u(96),
              height: u(3),
              borderRadius: u(2),
              background: "linear-gradient(90deg,#fff,#8fa6dd)",
            }}
          />
          <FitText
            text={FOUNDATION_NAME}
            size={26}
            min={14}
            maxWidth={540}
            lineHeight={34}
            style={{
              marginTop: u(12),
              color: "#fff",
              fontWeight: 500,
              letterSpacing: ".02em",
              textShadow: `0 ${u(2)} ${u(4)} rgba(0,0,0,.4)`,
            }}
          />
        </div>

        {/* card title + holder name on the silver wave */}
        <div
          style={{ position: "absolute", left: u(44), top: u(408), width: u(768) }}
        >
          <FitText
            text={CARD_FRONT_TITLE}
            size={28}
            min={12}
            maxWidth={768}
            lineHeight={34}
            style={{ color: NAVY, fontWeight: 600, letterSpacing: ".04em" }}
          />
          <FitText
            text={f.name}
            size={HOLDER_NAME_SIZE}
            min={HOLDER_NAME_MIN}
            maxWidth={768}
            lineHeight={HOLDER_NAME_LINE_HEIGHT}
            style={{
              marginTop: u(4),
              color: NAVY,
              fontWeight: 600,
              textShadow: EMBOSS(u),
            }}
          />
        </div>
      </CardShell>

      {/* ============================ BACK ============================= */}
      <CardShell>
        <CardBackground html={BACK_BG} />

        {/* card number (on the silver plate) */}
        <div
          style={{
            position: "absolute",
            left: u(40),
            top: u(112),
            width: u(776),
            height: u(112),
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <FitText
            text={f.number}
            size={72}
            min={28}
            maxWidth={744}
            lineHeight={76}
            style={{
              color: NAVY,
              fontWeight: 600,
              letterSpacing: ".06em",
              textShadow: EMBOSS(u),
            }}
          />
        </div>

        {/* card holder */}
        <div
          style={{ position: "absolute", left: u(44), top: u(248), width: u(768) }}
        >
          <div
            style={{
              fontSize: u(LABEL),
              lineHeight: u(30),
              height: u(30),
              fontWeight: 500,
              letterSpacing: ".04em",
              color: "#b9c3dc",
              display: "flex",
              alignItems: "center",
              gap: u(10),
              whiteSpace: "nowrap",
            }}
          >
            <span>Card Holder</span>
            {f.notAMember && (
              <span
                className={urduFont.className}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: u(4),
                  fontSize: u(LABEL),
                  lineHeight: u(30),
                  fontWeight: 600,
                  letterSpacing: "0",
                }}
              >
                <span style={{ fontFamily: FONT }}>(</span>
                <span dir="rtl">{HONORARY_MEMBER_URDU}</span>
                <span style={{ fontFamily: FONT }}>)</span>
              </span>
            )}
          </div>
          <FitText
            text={f.name}
            size={HOLDER_NAME_SIZE}
            min={HOLDER_NAME_MIN}
            maxWidth={768}
            lineHeight={HOLDER_NAME_LINE_HEIGHT}
            style={{
              marginTop: u(4),
              color: "#fff",
              fontWeight: 600,
              textShadow: `0 ${u(2)} ${u(4)} rgba(0,0,0,.45)`,
            }}
          />
        </div>

        {/* valid thru */}
        <div
          style={{
            position: "absolute",
            left: u(44),
            top: u(340),
            display: "flex",
            alignItems: "baseline",
            gap: u(16),
          }}
        >
          <div
            style={{
              fontSize: u(LABEL),
              lineHeight: u(30),
              fontWeight: 500,
              letterSpacing: ".04em",
              color: "#b9c3dc",
              whiteSpace: "nowrap",
            }}
          >
            Valid Thru
          </div>
          <div
            style={{
              fontSize: u(38),
              lineHeight: u(46),
              fontWeight: 500,
              letterSpacing: ".06em",
              color: "#fff",
              whiteSpace: "nowrap",
              textShadow: `0 ${u(2)} ${u(4)} rgba(0,0,0,.45)`,
            }}
          >
            {f.expiry}
          </div>
        </div>

        {/* notes */}
        <ul
          style={{
            position: "absolute",
            left: u(44),
            top: u(424),
            width: u(768),
            margin: 0,
            padding: 0,
            listStyle: "none",
            fontSize: u(17),
            lineHeight: u(25),
            fontWeight: 400,
            color: "#e6ebf7",
          }}
        >
          {NOTES.map((n) => (
            <li
              key={n}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: u(12),
                marginBottom: u(8),
              }}
            >
              <span
                style={{
                  flexShrink: 0,
                  marginTop: u(8),
                  width: u(9),
                  height: u(9),
                  transform: "rotate(45deg)",
                  background: "linear-gradient(135deg,#fff,#9aa0a9)",
                }}
              />
              <span style={{ flex: 1, minWidth: 0 }}>{n}</span>
            </li>
          ))}
        </ul>
      </CardShell>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Canvas / PDF rendering (same design, drawn at print resolution)    */
/* ------------------------------------------------------------------ */

/** Canvas pixels per design unit: 856 x 3 = 2568 px wide (about 760 dpi). */
const PX = 3;

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function loadBackground(inner: string): Promise<HTMLImageElement | null> {
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${DW} ${DH}" ` +
    `width="${DW * PX}" height="${DH * PX}" preserveAspectRatio="none">` +
    inner.split("__P__").join("p") +
    `</svg>`;
  return loadImage(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`);
}

type Shadow = { dx: number; dy: number; blur: number; color: string };

type TextOpts = {
  x: number;
  top: number;
  lineHeight: number;
  size: number;
  weight: number;
  color: string;
  align?: CanvasTextAlign;
  /** letter-spacing in em */
  ls?: number;
  shadows?: Shadow[];
  maxWidth?: number;
  min?: number;
  /** force a baseline (used for baseline-aligned rows) */
  baseline?: number;
};

function setFont(ctx: CanvasRenderingContext2D, weight: number, size: number, ls = 0) {
  ctx.font = `${weight} ${size}px ${FONT}`;
  (ctx as unknown as { letterSpacing?: string }).letterSpacing = `${ls * size}px`;
}

/** Baseline of a line box (same maths the browser uses for `line-height`). */
function baselineOf(ctx: CanvasRenderingContext2D, top: number, lineHeight: number, size: number) {
  const m = ctx.measureText("Hg");
  const asc = m.fontBoundingBoxAscent ?? size * 1.05;
  const desc = m.fontBoundingBoxDescent ?? size * 0.35;
  return top + lineHeight / 2 + (asc - desc) / 2;
}

function drawText(ctx: CanvasRenderingContext2D, text: string, o: TextOpts) {
  let size = o.size;
  setFont(ctx, o.weight, size, o.ls);
  if (o.maxWidth) {
    const w = ctx.measureText(text).width;
    if (w > o.maxWidth) {
      size = Math.max(o.min ?? 12, Math.floor(size * (o.maxWidth / w) * 10) / 10);
      setFont(ctx, o.weight, size, o.ls);
    }
  }
  const y = o.baseline ?? baselineOf(ctx, o.top, o.lineHeight, size);
  ctx.textAlign = o.align ?? "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = o.color;
  const shadows = o.shadows?.length ? o.shadows : [null];
  for (const s of shadows) {
    ctx.shadowColor = s ? s.color : "transparent";
    ctx.shadowOffsetX = s ? s.dx * PX : 0;
    ctx.shadowOffsetY = s ? s.dy * PX : 0;
    ctx.shadowBlur = s ? s.blur * PX : 0;
    ctx.fillText(text, o.x, y);
  }
  ctx.shadowColor = "transparent";
  ctx.shadowBlur = 0;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 0;
  return { baseline: y, size };
}

function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number) {
  const words = text.split(" ");
  const lines: string[] = [];
  let line = "";
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (line && ctx.measureText(test).width > maxWidth) {
      lines.push(line);
      line = w;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function roundedRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function createFaceCanvas() {
  const canvas = document.createElement("canvas");
  canvas.width = DW * PX;
  canvas.height = DH * PX;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas unavailable");
  return { canvas, ctx };
}

const SOFT = (dy: number, blur: number, a: number): Shadow => ({ dx: 0, dy, blur, color: `rgba(0,0,0,${a})` });
const EMBOSS_SHADOWS: Shadow[] = [
  { dx: 0, dy: 1, blur: 0, color: "rgba(255,255,255,.8)" },
  { dx: 0, dy: -1, blur: 1, color: "rgba(0,0,0,.25)" },
];

function drawFront(
  ctx: CanvasRenderingContext2D,
  f: ReturnType<typeof getFields>,
  bg: HTMLImageElement | null,
  logo: HTMLImageElement | null,
) {
  if (bg) ctx.drawImage(bg, 0, 0, DW * PX, DH * PX);
  ctx.save();
  ctx.scale(PX, PX);

  // logo (fills the whole 200 circle) + soft shadow
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.45)";
  ctx.shadowOffsetY = 6 * PX;
  ctx.shadowBlur = 16 * PX;
  ctx.fillStyle = "#0a2670";
  ctx.beginPath();
  ctx.arc(144, 176, 99, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  if (logo) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(144, 176, 100, 0, Math.PI * 2);
    ctx.clip();
    const box = 200;
    const k = Math.min(box / logo.width, box / logo.height);
    const w = logo.width * k;
    const h = logo.height * k;
    ctx.drawImage(logo, 144 - w / 2, 176 - h / 2, w, h);
    ctx.restore();
  }

  // names
  drawText(ctx, community.name, {
    x: 274, top: 112, lineHeight: 58, size: 50, min: 22, maxWidth: 540,
    weight: 600, color: "#ffffff", shadows: [SOFT(3, 6, 0.45)],
  });
  const bar = ctx.createLinearGradient(274, 0, 370, 0);
  bar.addColorStop(0, "#ffffff");
  bar.addColorStop(1, "#8fa6dd");
  ctx.fillStyle = bar;
  roundedRect(ctx, 274, 182, 96, 3, 1.5);
  ctx.fill();
  drawText(ctx, FOUNDATION_NAME, {
    x: 274, top: 197, lineHeight: 34, size: 26, min: 14, maxWidth: 540,
    weight: 500, ls: 0.02, color: "#ffffff", shadows: [SOFT(2, 4, 0.4)],
  });

  // card title + holder name
  drawText(ctx, CARD_FRONT_TITLE, {
    x: 44, top: 408, lineHeight: 34, size: 28, min: 12, maxWidth: 768,
    weight: 600, ls: 0.04, color: NAVY,
  });
  drawText(ctx, f.name, {
    x: 44, top: 446, lineHeight: HOLDER_NAME_LINE_HEIGHT, size: HOLDER_NAME_SIZE, min: HOLDER_NAME_MIN, maxWidth: 768,
    weight: 600, color: NAVY, shadows: EMBOSS_SHADOWS,
  });

  ctx.restore();
}

function drawBack(
  ctx: CanvasRenderingContext2D,
  f: ReturnType<typeof getFields>,
  bg: HTMLImageElement | null,
) {
  if (bg) ctx.drawImage(bg, 0, 0, DW * PX, DH * PX);
  ctx.save();
  ctx.scale(PX, PX);

  // card number (centered on the plate)
  drawText(ctx, f.number, {
    x: 428, top: 130, lineHeight: 76, size: 72, min: 28, maxWidth: 744, align: "center",
    weight: 600, ls: 0.06, color: NAVY, shadows: EMBOSS_SHADOWS,
  });

  // card holder (set label font before computing baseline so metrics aren't inherited from the 72px card number)
  setFont(ctx, 500, LABEL, 0.04);
  const holderBase = baselineOf(ctx, 248, 30, LABEL);
  drawText(ctx, "Card Holder", {
    x: 44, top: 248, lineHeight: 30, size: LABEL, weight: 500, ls: 0.04,
    color: "#b9c3dc", baseline: holderBase,
  });
  if (f.notAMember) {
    setFont(ctx, 500, LABEL, 0.04);
    const holderW = ctx.measureText("Card Holder").width;
    let cursorX = 44 + holderW + 10;

    setFont(ctx, 500, LABEL, 0);
    ctx.direction = "ltr";
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = "#b9c3dc";
    ctx.fillText("( ", cursorX, holderBase);
    cursorX += ctx.measureText("( ").width;

    ctx.font = `600 ${LABEL}px ${URDU_FONT}`;
    (ctx as unknown as { letterSpacing?: string }).letterSpacing = "0px";
    ctx.direction = "rtl";
    const urduW = ctx.measureText(HONORARY_MEMBER_URDU).width;
    ctx.textAlign = "right";
    ctx.fillText(HONORARY_MEMBER_URDU, cursorX + urduW, holderBase);
    cursorX += urduW;

    setFont(ctx, 500, LABEL, 0);
    ctx.direction = "ltr";
    ctx.textAlign = "left";
    ctx.fillText(" )", cursorX, holderBase);
  }
  drawText(ctx, f.name, {
    x: 44, top: 282, lineHeight: HOLDER_NAME_LINE_HEIGHT, size: HOLDER_NAME_SIZE, min: HOLDER_NAME_MIN, maxWidth: 768,
    weight: 600, color: "#ffffff", shadows: [SOFT(2, 4, 0.45)],
  });

  // valid thru (label and value share a baseline)
  setFont(ctx, 500, 38, 0.06);
  const vBase = baselineOf(ctx, 340, 46, 38);
  const label = drawText(ctx, "Valid Thru", {
    x: 44, top: 340, lineHeight: 30, size: LABEL, weight: 500, ls: 0.04,
    color: "#b9c3dc", baseline: vBase,
  });
  setFont(ctx, 500, label.size, 0.04);
  const labelW = ctx.measureText("Valid Thru").width;
  drawText(ctx, f.expiry, {
    x: 44 + labelW + 16, top: 340, lineHeight: 46, size: 38, weight: 500, ls: 0.06,
    color: "#ffffff", shadows: [SOFT(2, 4, 0.45)], baseline: vBase,
  });

  // notes
  let y = 424;
  setFont(ctx, 400, 17);
  for (const note of NOTES) {
    const lines = wrapLines(ctx, note, 768 - 9 - 12);
    ctx.save();
    ctx.translate(48.5, y + 8 + 4.5);
    ctx.rotate(Math.PI / 4);
    const d = ctx.createLinearGradient(-4.5, -4.5, 4.5, 4.5);
    d.addColorStop(0, "#ffffff");
    d.addColorStop(1, "#9aa0a9");
    ctx.fillStyle = d;
    ctx.fillRect(-4.5, -4.5, 9, 9);
    ctx.restore();
    lines.forEach((line, i) => {
      drawText(ctx, line, {
        x: 65, top: y + i * 25, lineHeight: 25, size: 17, weight: 400, color: "#e6ebf7",
      });
    });
    y += lines.length * 25 + 8;
  }

  ctx.restore();
}

/**
 * Draws both card faces at print resolution (2568 x 1620 px each).
 * Use this if you also want PNG downloads: `front.toDataURL("image/png")`.
 */
export async function renderMemberCardImages(card: MemberCardData) {
  if (typeof document !== "undefined" && document.fonts) {
    await Promise.all([
      ...[400, 500, 600].map((w) => document.fonts.load(`${w} 20px ${FONT}`)),
      document.fonts.load(`600 ${LABEL}px ${URDU_FONT}`, HONORARY_MEMBER_URDU),
    ]);
    await document.fonts.ready;
  }
  const f = getFields(card);
  const [frontBg, backBg, logo] = await Promise.all([
    loadBackground(FRONT_BG),
    loadBackground(BACK_BG),
    loadImage(community.logo),
  ]);

  const front = createFaceCanvas();
  drawFront(front.ctx, f, frontBg, logo);
  const back = createFaceCanvas();
  drawBack(back.ctx, f, backBg);

  return { front: front.canvas, back: back.canvas, number: f.rawNumber };
}

/**
 * Generates a 2-page PDF (front, back) at the exact card size
 * 85.60 x 53.98 mm (3.370 x 2.125 in), full bleed.
 */
export async function downloadMemberCardPdf(card: MemberCardData) {
  const { front, back, number } = await renderMemberCardImages(card);

  const doc = new jsPDF({
    orientation: "landscape",
    unit: "mm",
    format: [CARD_W_MM, CARD_H_MM],
  });
  doc.addImage(front.toDataURL("image/jpeg", 0.95), "JPEG", 0, 0, CARD_W_MM, CARD_H_MM);
  doc.addPage([CARD_W_MM, CARD_H_MM], "landscape");
  doc.addImage(back.toDataURL("image/jpeg", 0.95), "JPEG", 0, 0, CARD_W_MM, CARD_H_MM);
  doc.save(`${number}.pdf`);
}
