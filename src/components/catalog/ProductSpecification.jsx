const ROWS = [
  ['Material', (product) => product.material],
  ['Construction', (product) => product.ply],
  ['Board weight', (product) => product.gsm],
  [
    'Flute profile',
    (product) =>
      product.flute_type && !/^not applicable/i.test(String(product.flute_type)) ? product.flute_type : null,
  ],
  ['Available sizes', (product) => (product.dimensions || []).filter(Boolean).join(' · ')],
  ['Printing options', (product) => (product.printing_options || []).filter(Boolean).join(' · ')],
  ['Customisation', (product) => (product.finishing_options || []).filter(Boolean).join(' · ')],
  ['Applications', (product) => (product.applications || []).filter(Boolean).join(' · ')],
  // Minimum order is stated only where it has actually been recorded.
  ['Minimum order', (product) => product.minimum_quantity],
];

/**
 * The recorded specification register for one format. A field with nothing
 * recorded is left out entirely rather than shown as a placeholder, so every
 * line on the sheet is a real, verified attribute.
 */
export default function ProductSpecification({ product }) {
  const rows = ROWS.map(([label, read]) => [label, read(product)])
    .filter(([, value]) => value && String(value).trim())
    .map(([label, value]) => [label, String(value).trim()]);

  if (rows.length === 0) return null;

  return (
    <div className="border border-border bg-card">
      <div className="sheet-head">
        <span>Recorded specification</span>
        <span>{String(rows.length).padStart(2, '0')} attributes</span>
      </div>
      <dl>
        {rows.map(([label, value]) => (
          <div
            key={label}
            className="grid gap-1 border-b border-border px-5 py-3.5 last:border-b-0 sm:grid-cols-[minmax(0,11rem)_1fr] sm:gap-6"
          >
            <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">{label}</dt>
            <dd className="text-[14px] leading-relaxed">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}