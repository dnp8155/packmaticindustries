import { useId } from 'react';

/**
 * The studio preview: an oblique projection of the configured box, drawn from
 * the dimensions on screen, with the top, front and side panels all visible.
 *
 * This is an illustrative visualization. It is not a production drawing, it
 * asserts no tolerance, strength figure or certification, and it makes no claim
 * about what can be manufactured — the structure is drawn to size and confirmed
 * by the team before anything is made.
 */

const VIEW = { w: 460, h: 380 };
const PAD = 62;

/** Tones per board family, all from the shared board tokens. */
const TONES = {
  kraft: { top: 'hsl(var(--board-light))', front: 'hsl(var(--board-mid))', side: 'hsl(var(--board-dark))', line: 'hsl(var(--board-line))' },
  corrugated: { top: 'hsl(var(--board-light))', front: 'hsl(var(--board-mid))', side: 'hsl(var(--board-dark))', line: 'hsl(var(--board-line))' },
  carton: { top: 'hsl(var(--card))', front: 'hsl(var(--secondary))', side: 'hsl(var(--border))', line: 'hsl(var(--steel))' },
  cartonboard: { top: 'hsl(var(--card))', front: 'hsl(var(--secondary))', side: 'hsl(var(--border))', line: 'hsl(var(--steel))' },
  rigid: { top: 'hsl(var(--steel))', front: 'hsl(var(--board-dark))', side: 'hsl(var(--olive))', line: 'hsl(var(--primary))' },
  industrial: { top: 'hsl(var(--board-light))', front: 'hsl(var(--board-mid))', side: 'hsl(var(--board-dark))', line: 'hsl(var(--board-line))' },
};

const NOMINAL = { length: 300, width: 200, height: 150 };

const num = (value, fallback) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
};

const label = (value, unit) => (value ? `${value} ${unit}` : '—');

export default function BoxPreview({ styleKey, materialKey, printingKey, finishing, length, width, height, unit = 'mm' }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const tone = TONES[materialKey] || TONES.kraft;

  const L = num(length, NOMINAL.length);
  const W = num(width, NOMINAL.width);
  const H = num(height, NOMINAL.height);

  const availW = VIEW.w - PAD * 2;
  const availH = VIEW.h - PAD * 2;
  const scale = Math.min(availW / (L + W * 0.52), availH / (H + W * 0.34));

  const Ls = L * scale;
  const Ws = W * scale;
  const Hs = H * scale;
  const Dx = Ws * 0.52;
  const Dy = Ws * 0.34;

  const ox = PAD + (availW - (Ls + Dx)) / 2;
  const oy = PAD + (availH - (Hs + Dy)) / 2 + Dy + Hs;

  const topLeft = { x: ox, y: oy - Hs };
  const topRight = { x: ox + Ls, y: oy - Hs };
  const backRight = { x: ox + Ls + Dx, y: oy - Hs - Dy };
  const backLeft = { x: ox + Dx, y: oy - Hs - Dy };
  const bottomRight = { x: ox + Ls, y: oy };
  const sideBackBottom = { x: ox + Ls + Dx, y: oy - Dy };

  const poly = (points) => points.map((point) => `${point.x},${point.y}`).join(' ');
  const known = Boolean(length && width && height);

  const printed = printingKey && printingKey !== 'none';
  const sheen = finishing === 'Gloss' || finishing === 'Lamination';

  return (
    <svg
      viewBox={`0 0 ${VIEW.w} ${VIEW.h}`}
      className="h-auto w-full text-white"
      role="img"
      aria-label={`Illustrative preview of the configured box, ${label(length, unit)} by ${label(width, unit)} by ${label(height, unit)}`}
    >
      <defs>
        <linearGradient id={`sheen-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.34" />
          <stop offset="52%" stopColor="#ffffff" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <pattern id={`print-${uid}`} width="6" height="6" patternUnits="userSpaceOnUse">
          <rect width="6" height="6" fill="transparent" />
          <circle cx="1.6" cy="1.6" r="0.7" fill="currentColor" fillOpacity="0.5" />
        </pattern>
      </defs>

      {/* Reference ground line */}
      <line x1="PAD - 18" y1={oy} x2={VIEW.w - PAD + 18} y2={oy} stroke="currentColor" strokeOpacity="0.14" />

      {/* Side panel */}
      <polygon points={poly([bottomRight, sideBackBottom, backRight, topRight])} fill={tone.side} stroke={tone.line} strokeOpacity="0.55" strokeWidth="1.2" />
      {/* Front panel */}
      <polygon points={poly([{ x: ox, y: oy }, bottomRight, topRight, topLeft])} fill={tone.front} stroke={tone.line} strokeOpacity="0.55" strokeWidth="1.2" />
      {/* Top panel */}
      <polygon points={poly([topLeft, topRight, backRight, backLeft])} fill={tone.top} stroke={tone.line} strokeOpacity="0.55" strokeWidth="1.2" />

      {/* Printed area on the front panel */}
      {printed && (
        <g>
          <rect
            x={ox + Ls * 0.12}
            y={oy - Hs * 0.74}
            width={Ls * 0.76}
            height={Hs * 0.42}
            fill={printingKey === 'full' ? 'hsl(var(--primary))' : `url(#print-${uid})`}
            fillOpacity={printingKey === 'full' ? 0.5 : 1}
            stroke={printingKey === 'full' ? 'hsl(var(--primary))' : 'none'}
            strokeOpacity="0.6"
          />
          <circle cx={ox + Ls * 0.08} cy={oy - Hs * 0.1} r="3" fill="currentColor" fillOpacity="0.35" />
          <circle cx={ox + Ls * 0.08} cy={oy - Hs * 0.1} r="6.5" fill="none" stroke="currentColor" strokeOpacity="0.3" />
        </g>
      )}

      {/* Surface finish */}
      {sheen && <polygon points={poly([{ x: ox, y: oy }, bottomRight, topRight, topLeft])} fill={`url(#sheen-${uid})`} />}
      {finishing === 'Matte' && <polygon points={poly([{ x: ox, y: oy }, bottomRight, topRight, topLeft])} fill="currentColor" fillOpacity="0.07" />}

      {/* Construction detail per style */}
      <g fill="none" stroke={tone.line} strokeOpacity="0.7" strokeWidth="1.1">
        {styleKey === 'rsc' && (
          <>
            <line x1={(topLeft.x + backRight.x) / 2} y1={(topLeft.y + backRight.y) / 2} x2={(topRight.x + backLeft.x) / 2} y2={(topRight.y + backLeft.y) / 2} />
            <line x1={topLeft.x + Dx * 0.32} y1={topLeft.y - Dy * 0.32} x2={topRight.x + Dx * 0.32} y2={topRight.y - Dy * 0.32} strokeDasharray="5 4" strokeOpacity="0.45" />
          </>
        )}
        {styleKey === 'diecut' && (
          <>
            <path d={`M ${ox + Ls * 0.2} ${oy - Hs} L ${ox + Ls * 0.2} ${oy - Hs * 0.45} L ${ox + Ls * 0.5} ${oy - Hs * 0.28} L ${ox + Ls * 0.8} ${oy - Hs * 0.45} L ${ox + Ls * 0.8} ${oy - Hs}`} strokeDasharray="6 4" />
            <rect x={ox + Ls * 0.62} y={oy - Hs * 0.9} width={Ls * 0.24} height={Hs * 0.14} strokeDasharray="4 3" strokeOpacity="0.5" />
          </>
        )}
        {styleKey === 'mailer' && (
          <>
            <line x1={ox} y1={oy - Hs * 0.86} x2={ox + Ls} y2={oy - Hs * 0.86} strokeDasharray="7 4" />
            <line x1={ox + Ls * 0.5} y1={oy - Hs * 0.86} x2={ox + Ls * 0.5} y2={oy} strokeOpacity="0.35" />
          </>
        )}
        {styleKey === 'carton' && (
          <>
            <line x1={ox} y1={oy - Hs * 0.8} x2={ox + Ls} y2={oy - Hs * 0.8} strokeDasharray="7 4" />
            <path d={`M ${ox + Ls * 0.42} ${oy - Hs * 0.8} L ${ox + Ls * 0.5} ${oy - Hs * 0.6} L ${ox + Ls * 0.58} ${oy - Hs * 0.8}`} strokeOpacity="0.5" />
          </>
        )}
        {styleKey === 'rigid' && (
          <>
            <line x1={topLeft.x + 6} y1={topLeft.y + 4} x2={topRight.x + 6} y2={topRight.y + 4} strokeOpacity="0.5" />
            <line x1={ox + Ls * 0.5} y1={oy} x2={ox + Ls * 0.5} y2={oy - Hs} strokeDasharray="4 5" strokeOpacity="0.4" />
          </>
        )}
        {styleKey === 'inserts' && (
          <>
            <rect x={ox + Ls * 0.14} y={oy - Hs * 0.62} width={Ls * 0.72} height={Hs * 0.44} strokeDasharray="5 4" strokeOpacity="0.6" />
            <line x1={ox + Ls * 0.5} y1={oy - Hs * 0.62} x2={ox + Ls * 0.5} y2={oy - Hs * 0.18} strokeOpacity="0.4" />
          </>
        )}
      </g>

      {/* Dimension callouts */}
      <g stroke="currentColor" strokeOpacity="0.45">
        <line x1={ox} y1={oy + 26} x2={ox + Ls} y2={oy + 26} />
        <line x1={ox} y1={oy + 20} x2={ox} y2={oy + 32} />
        <line x1={ox + Ls} y1={oy + 20} x2={ox + Ls} y2={oy + 32} />
        <line x1={ox - 26} y1={oy} x2={ox - 26} y2={oy - Hs} />
        <line x1={ox - 32} y1={oy} x2={ox - 20} y2={oy} />
        <line x1={ox - 32} y1={oy - Hs} x2={ox - 20} y2={oy - Hs} />
        <line x1={topRight.x + 16} y1={topRight.y - 16} x2={sideBackBottom.x + 16} y2={sideBackBottom.y - 16} />
      </g>
      <text x={ox + Ls / 2} y={oy + 44} textAnchor="middle" className="font-mono" fontSize="10.5" letterSpacing="1.2" fill="currentColor" fillOpacity="0.85">
        L {label(length, unit)}
      </text>
      <text x={ox - 36} y={oy - Hs / 2} textAnchor="middle" transform={`rotate(-90 ${ox - 36} ${oy - Hs / 2})`} className="font-mono" fontSize="10.5" letterSpacing="1.2" fill="currentColor" fillOpacity="0.85">
        H {label(height, unit)}
      </text>
      <text
        x={topRight.x + 30}
        y={(topRight.y + sideBackBottom.y) / 2 - 18}
        textAnchor="middle"
        transform={`rotate(-34 ${topRight.x + 30} ${(topRight.y + sideBackBottom.y) / 2 - 18})`}
        className="font-mono"
        fontSize="10.5"
        letterSpacing="1.2"
        fill="currentColor"
        fillOpacity="0.85"
      >
        W {label(width, unit)}
      </text>

      <text x={VIEW.w - PAD - 4} y={VIEW.h - 14} textAnchor="end" className="font-mono" fontSize="9" letterSpacing="1.4" fill="currentColor" fillOpacity="0.4">
        {known ? 'ILLUSTRATIVE PREVIEW · NOT TO SCALE' : 'NOMINAL PROPORTIONS · DIMENSIONS TO BE CONFIRMED'}
      </text>
    </svg>
  );
}