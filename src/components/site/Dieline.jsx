import { useId } from 'react';

/**
 * Dimensioned RSC (regular slotted container) dieline.
 *
 * The blank is drawn from the dimensions actually held on the record — panel
 * widths, flap depths, fold lines and millimetre callouts — and falls back to a
 * nominal blank with unlettered callouts where the requirement has not been
 * specified yet. Nothing here asserts a tolerance, a strength figure or a
 * certification: those are confirmed in writing against the requirement.
 */

const NOMINAL = { length: 400, width: 300, height: 200 };
const GLUE_MM = 40;
const VIEW = { w: 1000, h: 640 };
const AREA = { x: 96, y: 76, w: 660, h: 388 };

function firstNumber(value) {
  const match = String(value ?? '').match(/\d+(?:\.\d+)?/);
  return match ? Number(match[0]) : null;
}

/** Pulls L × W × H out of the stored dimension strings, when they are there. */
export function parseDimensions(dimensions) {
  const numbers = ((dimensions || []).join(' ').match(/\d+(?:\.\d+)?/g) || []).map(Number);
  if (numbers.length >= 3) return { length: numbers[0], width: numbers[1], height: numbers[2] };
  return {};
}

export default function Dieline({
  dimensions = [],
  length,
  width,
  height,
  material,
  ply,
  reference,
  revision = 'A',
  sheet = '01',
  tone = 'dark',
  className = '',
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const hatchId = `dieline-${uid}`;

  const parsed = parseDimensions(dimensions);
  const L = firstNumber(length) ?? parsed.length;
  const W = firstNumber(width) ?? parsed.width;
  const H = firstNumber(height) ?? parsed.height;
  const measured = Boolean(L && W && H);

  const l = L || NOMINAL.length;
  const w = W || NOMINAL.width;
  const h = H || NOMINAL.height;

  const blankW = 2 * l + 2 * w + GLUE_MM;
  const blankH = h + w;

  const scale = Math.min(AREA.w / blankW, AREA.h / blankH);
  const drawW = blankW * scale;
  const drawH = blankH * scale;
  const ox = AREA.x + (AREA.w - drawW) / 2;
  const oy = AREA.y + (AREA.h - drawH) / 2;

  const glueW = GLUE_MM * scale;
  const flapH = (w / 2) * scale;
  const bodyH = h * scale;
  const bodyTop = oy + flapH;
  const bodyBottom = bodyTop + bodyH;
  const midY = bodyTop + bodyH / 2;

  const panelMm = [l, w, l, w];
  const panelPx = panelMm.map((mm) => mm * scale);
  const lefts = [];
  let cursor = ox + glueW;
  panelPx.forEach((px) => {
    lefts.push(cursor);
    cursor += px;
  });
  const rightEdge = cursor;
  const baseline = oy + drawH + 26;

  const callout = (letter, value) => (measured ? `${letter} ${Math.round(value)}` : letter);

  const cell = (x, y, label, value) => (
    <g key={`${label}-${y}`}>
      <text x={x} y={y} className="font-mono" fontSize="8.5" letterSpacing="1.3" fill="currentColor" fillOpacity="0.55">
        {label}
      </text>
      <text x={x} y={y + 12} className="font-mono" fontSize="10.5" letterSpacing="0.7" fill="currentColor" fillOpacity="0.9">
        {value}
      </text>
    </g>
  );

  return (
    <svg
      viewBox={`0 0 ${VIEW.w} ${VIEW.h}`}
      className={`${tone === 'light' ? 'text-foreground' : 'text-white'} h-auto w-full ${className}`}
      role="img"
      aria-label={
        measured
          ? `Regular slotted container dieline, ${Math.round(l)} by ${Math.round(w)} by ${Math.round(h)} millimetres`
          : 'Regular slotted container dieline, dimensions confirmed during specification review'
      }
    >
      <defs>
        <pattern id={hatchId} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="7" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1" />
        </pattern>
      </defs>

      {/* Sheet frame and registration marks */}
      <rect x="20" y="20" width={VIEW.w - 40} height={VIEW.h - 40} fill="none" stroke="currentColor" strokeOpacity="0.14" />
      {[
        [20, 20],
        [VIEW.w - 20, 20],
        [20, VIEW.h - 20],
        [VIEW.w - 20, VIEW.h - 20],
      ].map(([x, y]) => (
        <g key={`reg-${x}-${y}`} stroke="currentColor" strokeOpacity="0.3">
          <line x1={x - 7} y1={y} x2={x + 7} y2={y} />
          <line x1={x} y1={y - 7} x2={x} y2={y + 7} />
        </g>
      ))}
      <text
        x="36"
        y={VIEW.h / 2}
        textAnchor="middle"
        transform={`rotate(-90 36 ${VIEW.h / 2})`}
        className="font-mono"
        fontSize="9.5"
        letterSpacing="3"
        fill="currentColor"
        fillOpacity="0.4"
      >
        PACKAGING DRAWING · SHEET {sheet}
      </text>

      {/* Blank: body panels, glue flap, flaps, fold lines */}
      <rect x={ox} y={bodyTop} width={glueW} height={bodyH} fill="none" stroke="currentColor" strokeOpacity="0.4" />
      {lefts.map((x, index) => (
        <rect
          key={`panel-${index}`}
          x={x}
          y={bodyTop}
          width={panelPx[index]}
          height={bodyH}
          fill={`url(#${hatchId})`}
          stroke="currentColor"
          strokeOpacity="0.5"
          strokeWidth="1.2"
        />
      ))}
      {lefts.map((x, index) => (
        <g key={`flap-${index}`} fill="none" stroke="currentColor" strokeOpacity="0.4">
          <rect x={x + 2} y={oy} width={Math.max(panelPx[index] - 4, 1)} height={flapH} />
          <rect x={x + 2} y={bodyBottom} width={Math.max(panelPx[index] - 4, 1)} height={flapH} />
        </g>
      ))}
      <g stroke="currentColor" strokeOpacity="0.38" strokeDasharray="5 4">
        {lefts.map((x, index) => (
          <line key={`fold-v-${index}`} x1={x} y1={oy} x2={x} y2={oy + drawH} />
        ))}
        <line x1={ox} y1={bodyTop} x2={rightEdge} y2={bodyTop} />
        <line x1={ox} y1={bodyBottom} x2={rightEdge} y2={bodyBottom} />
      </g>

      {/* Panel callouts */}
      {lefts.map((x, index) => (
        <text
          key={`callout-${index}`}
          x={x + panelPx[index] / 2}
          y={midY + 4}
          textAnchor="middle"
          className="font-mono"
          fontSize="11"
          letterSpacing="1.4"
          fill="currentColor"
          fillOpacity="0.85"
        >
          {callout(index % 2 === 0 ? 'L' : 'W', panelMm[index])}
        </text>
      ))}
      <text
        x={ox + glueW / 2}
        y={midY}
        textAnchor="middle"
        transform={`rotate(-90 ${ox + glueW / 2} ${midY})`}
        className="font-mono"
        fontSize="8.5"
        letterSpacing="1.6"
        fill="currentColor"
        fillOpacity="0.6"
      >
        GLUE
      </text>

      {/* Height, flap depth and overall blank dimensions */}
      <g stroke="currentColor" strokeOpacity="0.45">
        <line x1={ox - 26} y1={bodyTop} x2={ox - 26} y2={bodyBottom} />
        <line x1={ox - 32} y1={bodyTop} x2={ox - 20} y2={bodyTop} />
        <line x1={ox - 32} y1={bodyBottom} x2={ox - 20} y2={bodyBottom} />
      </g>
      <text x={ox - 36} y={midY + 4} textAnchor="end" className="font-mono" fontSize="11" letterSpacing="1.2" fill="currentColor" fillOpacity="0.85">
        {callout('H', h)}
      </text>
      <line x1={ox - 26} y1={oy} x2={ox - 26} y2={bodyTop} stroke="currentColor" strokeOpacity="0.3" />
      <text x={ox - 36} y={oy + flapH / 2 + 4} textAnchor="end" className="font-mono" fontSize="8.5" letterSpacing="1" fill="currentColor" fillOpacity="0.6">
        W/2
      </text>

      <g stroke="currentColor" strokeOpacity="0.4">
        <line x1={ox} y1={baseline} x2={rightEdge} y2={baseline} />
        <line x1={ox} y1={baseline - 6} x2={ox} y2={baseline + 6} />
        <line x1={rightEdge} y1={baseline - 6} x2={rightEdge} y2={baseline + 6} />
      </g>
      <text
        x={(ox + rightEdge) / 2}
        y={baseline + 20}
        textAnchor="middle"
        className="font-mono"
        fontSize="10"
        letterSpacing="1.4"
        fill="currentColor"
        fillOpacity="0.7"
      >
        {measured ? `BLANK ${Math.round(blankW)} MM` : 'BLANK WIDTH · TBC'}
      </text>

      {/* Title block */}
      <g>
        <rect x="640" y="486" width="340" height="132" fill="none" stroke="currentColor" strokeOpacity="0.28" />
        <text x="654" y="506" className="font-mono" fontSize="10" letterSpacing="1.6" fill="currentColor" fillOpacity="0.8">
          RSC DIELINE · REV {revision}
        </text>
        <line x1="640" y1="514" x2="980" y2="514" stroke="currentColor" strokeOpacity="0.2" />
        {cell(654, 532, 'REFERENCE', reference || '—')}
        {cell(822, 532, 'SCALE', 'FIT TO SHEET')}
        {cell(654, 558, 'MATERIAL', material || '—')}
        {cell(822, 558, 'WALL / PLY', ply || '—')}
        {cell(654, 584, 'SHEET', `${sheet} / 01`)}
        {cell(822, 584, 'UNITS', 'MM')}
        <text x="654" y="610" className="font-mono" fontSize="8" letterSpacing="1.1" fill="currentColor" fillOpacity="0.5">
          {measured ? 'DIMENSIONS IN MM · SCALE FIT TO SHEET' : 'DIMENSIONS TO BE CONFIRMED DURING SPECIFICATION REVIEW'}
        </text>
      </g>
    </svg>
  );
}