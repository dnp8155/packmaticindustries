import { Link } from 'react-router-dom';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';

const AVAILABILITY = {
  available: 'Available',
  made_to_order: 'Made to order',
  review_required: 'Requirement review',
};

const ROWS = [
  ['Material', (p) => p.material],
  ['Ply / construction', (p) => p.ply],
  ['GSM', (p) => p.gsm],
  ['Flute type', (p) => p.flute_type],
  ['Available dimensions', (p) => (p.dimensions || []).join(' · ')],
  ['Printing options', (p) => (p.printing_options || []).join(' · ')],
  ['Finishing options', (p) => (p.finishing_options || []).join(' · ')],
  ['Applications', (p) => (p.applications || []).join(' · ')],
  ['Minimum order', (p) => p.minimum_quantity],
  ['Availability', (p) => AVAILABILITY[p.availability]],
];

/**
 * Side-by-side specification sheet for the formats gathered in the quote list.
 * Empty fields show a dash rather than disappearing, so the columns stay aligned.
 */
export default function CompareDialog({ products = [], open, onOpenChange }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[86vh] max-w-5xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="display-sm">Compare packaging formats</DialogTitle>
          <DialogDescription className="text-sm leading-relaxed text-muted-foreground">
            Specifications describe the format. Material, GSM, ply and print are confirmed with your quotation.
          </DialogDescription>
        </DialogHeader>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[620px] border-collapse text-sm">
            <thead>
              <tr>
                <th scope="col" className="w-44 border-b border-border pb-3 text-left align-bottom">
                  <span className="tech-label">Specification</span>
                </th>
                {products.map((product) => (
                  <th
                    key={product.id || product.slug}
                    scope="col"
                    className="border-b border-border pb-3 pl-5 text-left align-bottom"
                  >
                    <Link
                      to={`/product/${product.slug}`}
                      className="font-display text-[1.05rem] font-medium transition-colors hover:text-primary"
                    >
                      {product.name}
                    </Link>
                    <span className="mt-1 block font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted-foreground">
                      {product.category_name}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map(([label, read]) => (
                <tr key={label}>
                  <th
                    scope="row"
                    className="border-b border-border py-3 pr-4 text-left align-top font-normal"
                  >
                    <span className="tech-label">{label}</span>
                  </th>
                  {products.map((product) => {
                    const value = read(product);
                    return (
                      <td
                        key={`${product.id || product.slug}-${label}`}
                        className="border-b border-border py-3 pl-5 align-top text-[13.5px]"
                      >
                        {value || <span className="text-muted-foreground">—</span>}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Link
            to={`/request-quote?products=${encodeURIComponent(products.map((product) => product.slug).join(','))}&source=catalogue-compare`}
            className="btn-signal"
          >
            Request pricing for these {products.length} formats ↗
          </Link>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            One enquiry · several requirements
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}