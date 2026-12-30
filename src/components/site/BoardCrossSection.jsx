import { useId } from 'react';

/**
 * Dimensioned cross-section through single-wall corrugated board.
 *
 * The section is drawn, not measured: every callout is marked TBC because the
 * caliper, flute pitch and liner grades are fixed against the requirement and
 * issued on the specification sheet. The drawing is deliberately separated from
 * the catalogue figures elsewhere on the page so a reference profile is never
 * read as a verified stock specification.
 */

const PITCH = 62;
const SEGMENTS = 9;
const X0 = 171;
const X1 = X0 + PITCH * SEGMENTS;
const LINER_TOP = 116;
const LINER_H = 11;
const CREST = LINER_TOP + LINER_H + 1;
const TROUGH = CREST + 58;
const INNER_TOP = TROUGH + 1;
const BOARD_BOTTOM = INNER_TOP + LINER_H;

function flutePath() {
  let d = `M ${X0} ${TROUGH}`;
  for (let index = 0; index < SEGMENTS; index += 1) {
    const x = X0 + index * PITCH;
    const half = PITCH / 2;
    d += ` C ${x + half * 0.3} ${TROUGH}, ${x + half * 0.7} ${CREST}, ${x + half} ${CREST}`;
    d += ` C ${x + half + half * 0.3} ${CREST}, ${x + half + half * 0.7} ${TROUGH}, ${x + PITCH} ${TROUGH}`;
  }
  return d;
}

const LAYERS = [
  { code: 'L1', label: 'Outer liner', y: LINER_TOP + LINER_H / 2, target: X0 - 8 },
  { code: 'L2', label: 'Fluted medium', y: (CREST + TROUGH) / 2, target: X0 + PITCH / 2 },
  { code: 'L3', label: 'Inner liner', y: INNER_TOP + LINER_H / 2, target: X0 - 8 },
];

export default function BoardCrossSection({ tone = 'light', className = '' }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const hatchId = `board-${uid}`;
  const pitchY = 280;
  const caliperX = X1 + 52;

  return (
    <svg
      viewBox="0 0 900 390"
      className={`${tone === 'light' ? 'text-foreground' : 'text-white'} h-auto w-full ${className}`}
      role="img"
      aria-label="Cross-section through single wall corrugated board showing the outer liner, fluted medium and inner liner"
    >
      <defs>
        <pattern id={hatchId} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="7" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />
        </pattern>
      </defs>

      {/* Sheet head */}
      <text x="24" y="40" className="font-mono" fontSize="10.5" letterSpacing="2" fill="currentColor" fillOpacity="0.85">
        BOARD SECTION · SINGLE WALL
      </text>
      <text x="876" y="40" textAnchor="end" className="font-mono" fontSize="10" letterSpacing="1.8" fill="currentColor" fillOpacity="0.5">
        REFERENCE · NOT A STOCK SPEC
      </text>
      <line x1="24" y1="56" x2="876" y2="56" stroke="currentColor" strokeOpacity="0.18" />

      {/* Liners and fluted medium */}
      <rect x={X0 - 8} y={LINER_TOP} width={X1 - X0 + 16} height={LINER_H} fill={`url(#${hatchId})`} stroke="currentColor" strokeOpacity="0.55" />
      <rect x={X0 - 8} y={INNER_TOP} width={X1 - X0 + 16} height={LINER_H} fill={`url(#${hatchId})`} stroke="currentColor" strokeOpacity="0.55" />
      <path d={flutePath()} fill="none" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.6" />

      {/* Layer leaders */}
      {LAYERS.map((layer) => (
        <g key={layer.code}>
          <text
            x="24"
            y={layer.y + 3.5}
            className="font-mono"
            fontSize="10"
            letterSpacing="1.3"
            fill="currentColor"
            fillOpacity="0.75"
          >
            {layer.code} · {layer.label.toUpperCase()}
          </text>
          <line x1="152" y1={layer.y} x2={layer.target} y2={layer.y} stroke="currentColor" strokeOpacity="0.35" />
          <circle cx={layer.target} cy={layer.y} r="2" fill="currentColor" fillOpacity="0.55" />
        </g>
      ))}

      {/* Caliper — overall board thickness */}
      <g stroke="currentColor" strokeOpacity="0.45">
        <line x1={caliperX} y1={LINER_TOP} x2={caliperX} y2={BOARD_BOTTOM} />
        <line x1={caliperX - 7} y1={LINER_TOP} x2={caliperX + 7} y2={LINER_TOP} />
        <line x1={caliperX - 7} y1={BOARD_BOTTOM} x2={caliperX + 7} y2={BOARD_BOTTOM} />
        <line x1={X1 + 8} y1={LINER_TOP} x2={caliperX + 7} y2={LINER_TOP} strokeOpacity="0.2" />
        <line x1={X1 + 8} y1={BOARD_BOTTOM} x2={caliperX + 7} y2={BOARD_BOTTOM} strokeOpacity="0.2" />
      </g>
      <text
        x={caliperX + 22}
        y={(LINER_TOP + BOARD_BOTTOM) / 2}
        textAnchor="middle"
        transform={`rotate(-90 ${caliperX + 22} ${(LINER_TOP + BOARD_BOTTOM) / 2})`}
        className="font-mono"
        fontSize="10"
        letterSpacing="1.6"
        fill="currentColor"
        fillOpacity="0.75"
      >
        CALIPER · TBC
      </text>

      {/* Flute pitch — one full flute */}
      <g stroke="currentColor" strokeOpacity="0.45">
        <line x1={X0} y1={BOARD_BOTTOM + 6} x2={X0} y2={pitchY + 8} strokeOpacity="0.22" />
        <line x1={X0 + PITCH} y1={BOARD_BOTTOM + 6} x2={X0 + PITCH} y2={pitchY + 8} strokeOpacity="0.22" />
        <line x1={X0} y1={pitchY} x2={X0 + PITCH} y2={pitchY} />
        <line x1={X0} y1={pitchY - 7} x2={X0} y2={pitchY + 7} />
        <line x1={X0 + PITCH} y1={pitchY - 7} x2={X0 + PITCH} y2={pitchY + 7} />
      </g>
      <text
        x={X0 + PITCH / 2}
        y={pitchY + 24}
        textAnchor="middle"
        className="font-mono"
        fontSize="10"
        letterSpacing="1.6"
        fill="currentColor"
        fillOpacity="0.75"
      >
        FLUTE PITCH · TBC
      </text>

      {/* Flute height — crest to trough */}
      <g stroke="currentColor" strokeOpacity="0.4">
        <line x1={X0 + PITCH * 1.5} y1={CREST} x2={X0 + PITCH * 1.5 + 70} y2={CREST} strokeOpacity="0.2" />
        <line x1={X0 + PITCH * 1.5} y1={TROUGH} x2={X0 + PITCH * 1.5 + 70} y2={TROUGH} strokeOpacity="0.2" />
        <line x1={X0 + PITCH * 1.5 + 56} y1={CREST} x2={X0 + PITCH * 1.5 + 56} y2={TROUGH} />
        <line x1={X0 + PITCH * 1.5 + 49} y1={CREST} x2={X0 + PITCH * 1.5 + 63} y2={CREST} />
        <line x1={X0 + PITCH * 1.5 + 49} y1={TROUGH} x2={X0 + PITCH * 1.5 + 63} y2={TROUGH} />
      </g>
      <text
        x={X0 + PITCH * 1.5 + 70}
        y={(CREST + TROUGH) / 2 + 4}
        className="font-mono"
        fontSize="10"
        letterSpacing="1.4"
        fill="currentColor"
        fillOpacity="0.75"
      >
        FLUTE HEIGHT · TBC
      </text>

      <text x="24" y="352" className="font-mono" fontSize="9.5" letterSpacing="1.2" fill="currentColor" fillOpacity="0.5">
        REFERENCE SECTION. CALIPER, PITCH AND LINER GRADE ARE CONFIRMED ON THE SPECIFICATION SHEET.
      </text>
    </svg>
  );
}