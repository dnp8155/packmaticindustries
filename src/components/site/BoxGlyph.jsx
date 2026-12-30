/**
 * Isometric box illustration used wherever a product has no photograph yet.
 * Palettes are built from the shared board tokens, so the glyph belongs to the
 * same material world as the photography and the technical drawings.
 */

const BOARD = {
  top: 'hsl(var(--board-light))',
  left: 'hsl(var(--board-dark))',
  right: 'hsl(var(--board-mid))',
  line: 'hsl(var(--board-line))',
};

const NEWSBOARD = {
  top: 'hsl(var(--card))',
  left: 'hsl(var(--border))',
  right: 'hsl(var(--secondary))',
  line: 'hsl(var(--steel))',
};

const DARK = {
  top: 'hsl(var(--olive))',
  left: 'hsl(var(--void))',
  right: 'hsl(var(--graphite))',
  line: 'hsl(var(--primary))',
};

export const GLYPH_PALETTES = {
  corrugated: BOARD,
  kraft: BOARD,
  mailer: BOARD,
  industrial: BOARD,
  custom: { ...BOARD, line: 'hsl(var(--primary))' },
  carton: NEWSBOARD,
  food: NEWSBOARD,
  rigid: DARK,
};

export default function BoxGlyph({ variant = 'corrugated', className = '', label = 'Packaging box illustration', showLines = true }) {
  const palette = GLYPH_PALETTES[variant] || GLYPH_PALETTES.corrugated;
  return (
    <svg viewBox="0 0 200 160" className={className} role="img" aria-label={label}>
      <g>
        <polygon points="30,55 100,90 100,140 30,105" fill={palette.left} />
        <polygon points="170,55 100,90 100,140 170,105" fill={palette.right} />
        <polygon points="100,20 170,55 100,90 30,55" fill={palette.top} />
        {showLines && (
          <g fill="none" stroke={palette.line} strokeWidth="1.1" opacity="0.75">
            <polyline points="30,55 100,90 170,55" />
            <line x1="100" y1="20" x2="100" y2="90" />
            <line x1="30" y1="105" x2="100" y2="140" />
            <line x1="170" y1="105" x2="100" y2="140" />
            <line x1="100" y1="90" x2="100" y2="140" />
            <line x1="65" y1="37" x2="65" y2="72" strokeDasharray="3 4" />
            <line x1="135" y1="37" x2="135" y2="72" strokeDasharray="3 4" />
          </g>
        )}
        <path d="M100 20 L170 55 L100 90 L30 55 Z" fill="none" stroke={palette.line} strokeWidth="0.8" opacity="0.4" />
      </g>
    </svg>
  );
}