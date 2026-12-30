/**
 * Recorded board profile for a format, set out as a drawing register. Only the
 * fields actually held on the record are printed — anything absent reads as a
 * dash rather than an invented figure.
 */

const ROWS = [
  ['Material / liner', (product) => product.material],
  ['Wall / ply', (product) => product.ply],
  ['Board weight', (product) => product.gsm],
  ['Flute profile', (product) => product.flute_type],
  ['Available dimensions', (product) => (product.dimensions || []).join(' · ')],
  ['Printing options', (product) => (product.printing_options || []).join(' · ')],
  ['Finishing options', (product) => (product.finishing_options || []).join(' · ')],
  ['Intended applications', (product) => (product.applications || []).join(' · ')],
];

export default function BoardProfile({ product, className = '' }) {
  const rows = ROWS.map(([label, read]) => [label, read(product) || null]);

  return (
    <div className={`sheet ${className}`}>
      <div className="sheet-head">
        <span>Board profile</span>
        <span>{product?.sku ? `Ref ${product.sku}` : 'Ref —'}</span>
      </div>
      <dl className="px-5 py-1">
        {rows.map(([label, value]) => (
          <div key={label} className="ledger-row">
            <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">{label}</dt>
            <dd className={`text-[13.5px] leading-relaxed ${value ? 'text-foreground' : 'text-muted-foreground'}`}>
              {value || '—'}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}