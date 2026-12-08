import type { CSSProperties } from "react";
import { formatPrice, numberWord } from "@/lib/format";
import type { CatalogueStats, SizeGuide } from "@/lib/products";
import { StandardController } from "./StandardController";

const SECTION_ID = "bucke-standard";
const FLAT_ID = "bucke-standard-flat";

interface BuckeStandardProps {
  stats: CatalogueStats;
  /** The tops size guide: the flat is labelled with its size M row. */
  guide: SizeGuide;
}

/**
 * "Designed with precision", shown rather than claimed: a garment tech-pack
 * flat of a hoodie with its size M measurements, beside the spec sheet every
 * piece is held to. Prices and sizes come from the catalogue and the size
 * guide, so this section can't contradict the product pages.
 */
export function BuckeStandard({ stats, guide }: BuckeStandardProps) {
  const sizes = guide.rows.map((r) => r.size);
  const sample = guide.rows.find((r) => r.size === "M") ?? guide.rows[Math.floor(guide.rows.length / 2)];
  const [chest, length, sleeve] = sample.values;

  const specs = [
    {
      label: "Price",
      value: `${formatPrice(stats.minPrice)}–${formatPrice(stats.maxPrice)}`,
      note: `Every one of the ${stats.count} pieces in the shop.`,
    },
    {
      label: "Sizes",
      value: `${sizes[0]}–${sizes[sizes.length - 1]}`,
      note: `${capitalize(numberWord(sizes.length))} sizes on every piece, each with a measured size chart.`,
    },
    {
      label: "Cloth",
      value: "Heavyweight",
      note: "Dense loopback fleece, compact jersey and washed denim.",
    },
    {
      label: "Shipping",
      value: "Free",
      note: "On every order, dispatched within 24 hours.",
    },
    {
      label: "Returns",
      value: "30 days",
      note: "Free returns, for any reason.",
    },
  ];

  return (
    <section
      id={SECTION_ID}
      aria-labelledby="standard-title"
      className="container-page pt-24 pb-8 md:pt-36"
    >
      <div className="grid gap-3 md:grid-cols-12 md:items-end md:gap-6">
        <h2 id="standard-title" className="type-display text-display-xl md:col-span-7">
          The Bucke
          <br /> standard.
        </h2>
        <p className="max-w-sm text-base text-grey-600 md:col-span-4 md:col-start-9 md:text-lg">
          Low prices are no excuse for loose work. Every piece is cut from a measured pattern, graded size by
          size and made from heavier cloth than the price suggests.
        </p>
      </div>

      <div className="mt-14 grid gap-14 md:mt-20 md:grid-cols-12 md:gap-6">
        <figure className="md:col-span-6 lg:col-span-5">
          <div className="bg-white px-1 py-6 sm:px-8 sm:py-10">
            <HoodieFlat
              id={FLAT_ID}
              size={sample.size}
              labels={{
                chest: `${guide.columns[0].replace(/[()]/g, "")} ${chest} cm`,
                length: `${guide.columns[1]} ${length} cm`,
                sleeve: `${guide.columns[2]} ${sleeve} cm`,
              }}
            />
          </div>
          <figcaption className="mt-3 text-sm text-grey-600">
            Size {sample.size}, measured flat. The full chart is on every product page.
          </figcaption>
        </figure>

        <dl className="border-b border-grey-200 md:col-span-6 md:col-start-7 lg:col-span-6 lg:col-start-7">
          {specs.map((spec) => (
            <div
              key={spec.label}
              className="grid grid-cols-[5.5rem_1fr] gap-x-4 border-t border-grey-200 py-5 sm:grid-cols-[8rem_1fr] md:py-6"
            >
              <dt className="type-label pt-1.5 text-grey-600 md:pt-2.5">{spec.label}</dt>
              <dd>
                <p className="type-display text-display-md">{spec.value}</p>
                <p className="mt-2 text-sm text-grey-600">{spec.note}</p>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <StandardController flatId={FLAT_ID} />
    </section>
  );
}

function capitalize(word: string): string {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

/* ---------- Technical flat ----------
 * Front view of a pullover hoodie drawn like a tech-pack flat, about 4
 * viewBox units to the centimetre. Dimension lines are drawn in local
 * coordinates (start at 0, run along +x) so they can draw in with a single
 * scaleX; see .spec-flat in globals.css.
 */

const W = 480; // mirror axis is W / 2
const mirrorX = (x: number) => W - x;

/** Left half outlines; the right half is the same path mirrored. */
const SLEEVE_LEFT = "M100 138 L44 372 L88 366 L116 206";
const CUFF_LEFT = "M44 372 L40 392 L86 386 L88 366 Z";

function mirrorPath(d: string): string {
  return d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_, x, y) => `${mirrorX(Number(x))} ${y}`);
}

/** Rib texture: short vertical strokes across the hem band. */
const HEM_RIBS = Array.from({ length: 29 }, (_, i) => 128 + i * 8);

interface FlatProps {
  id: string;
  size: string;
  labels: { chest: string; length: string; sleeve: string };
}

function HoodieFlat({ id, size, labels }: FlatProps) {
  return (
    <svg
      id={id}
      viewBox="14 10 452 398"
      className="spec-flat mx-auto block h-auto w-full max-w-[30rem] text-ink"
      role="img"
      aria-label={`Technical flat of a pullover hoodie, size ${size}: ${labels.chest}, ${labels.length}, ${labels.sleeve}.`}
    >
      <g fill="var(--color-white)" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
        {/* Sleeves sit behind the body. */}
        <path d={`${SLEEVE_LEFT} Z`} />
        <path d={`${mirrorPath(SLEEVE_LEFT)} Z`} />
        <path d={CUFF_LEFT} />
        <path d={mirrorPath(CUFF_LEFT)} />

        {/* Body: shoulder line, side seams, down to the hem rib. */}
        <path d="M196 112 L100 138 L116 206 L116 376 L364 376 L364 206 L380 138 L284 112 Z" />
        <rect x="120" y="376" width="240" height="22" />

        {/* Hood: outer shell, then the face opening crossing at centre front. */}
        <path d="M196 112 C178 96 170 62 188 40 C202 24 222 19 240 19 C258 19 278 24 292 40 C310 62 302 96 284 112" />
        <path d="M210 116 C202 90 212 60 240 54 C268 60 278 90 270 116 L240 148 Z" />

        {/* Kangaroo pocket. */}
        <path d="M176 286 L304 286 L322 366 L158 366 Z" />
      </g>

      <g fill="none" stroke="currentColor" strokeWidth="0.75" strokeLinecap="round">
        {/* Stitching: pocket topstitch, hood seam, hem rib. */}
        <path d="M180 290 L300 290 L316 362 L164 362 Z" strokeDasharray="3 3" />
        <path d="M240 54 L240 19" strokeDasharray="3 3" />
        {HEM_RIBS.map((x) => (
          <line key={x} x1={x} y1="381" x2={x} y2="393" />
        ))}
        {/* Drawcords with aglets. */}
        <path d="M232 140 L227 192" strokeWidth="1.25" />
        <path d="M248 140 L253 192" strokeWidth="1.25" />
        <path d="M227 192 L226.4 200" strokeWidth="3" />
        <path d="M253 192 L253.6 200" strokeWidth="3" />
      </g>

      {/* Dimensions. The length line starts level with the high point of the
          shoulder, joined to it by a dashed extension line. */}
      <path d="M284 112 L346 112" fill="none" stroke="var(--color-accent)" strokeWidth="0.75" strokeDasharray="2 3" />
      <Dimension x1={116} y1={214} x2={364} y2={214} label={labels.chest} labelBg="white" delay={0} />
      <Dimension x1={336} y1={112} x2={336} y2={398} label={labels.length} labelBg="white" delay={180} />
      <Dimension x1={84.4} y1={134.3} x2={24.4} y2={388.3} label={labels.sleeve} labelBg="white" delay={360} />
    </svg>
  );
}

interface DimensionProps {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  label: string;
  /** Fill behind the label so the line doesn't run through the text. */
  labelBg: string;
  /** Stagger for the draw-in, in ms. */
  delay: number;
}

function Dimension({ x1, y1, x2, y2, label, labelBg, delay }: DimensionProps) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  const deg = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  // Keep the label reading left-to-right or bottom-to-top.
  const flip = deg >= 90 || deg < -90;
  const labelW = label.length * 8.6 + 16;

  return (
    <g
      transform={`translate(${x1} ${y1}) rotate(${deg})`}
      style={{ "--d": `${delay}ms` } as CSSProperties}
      color="var(--color-accent)"
    >
      <g className="dim-draw" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round">
        <line x1="0" y1="0" x2={len} y2="0" />
        <line x1="0" y1="-6" x2="0" y2="6" />
        <line x1={len} y1="-6" x2={len} y2="6" />
      </g>
      <g className="dim-label" transform={`translate(${len / 2} 0)${flip ? " rotate(180)" : ""}`}>
        <rect x={-labelW / 2} y="-11.5" width={labelW} height="23" fill={`var(--color-${labelBg})`} />
        <text
          textAnchor="middle"
          dominantBaseline="central"
          fill="currentColor"
          fontSize="15"
          fontWeight="500"
          className="tabular-nums"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          {label}
        </text>
      </g>
    </g>
  );
}
