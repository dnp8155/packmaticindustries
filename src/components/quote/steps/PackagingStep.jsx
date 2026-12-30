import { useMemo, useState } from 'react';
import { TriangleAlert, X } from 'lucide-react';
import QuoteField from '@/components/quote/QuoteField';
import { fieldInput, fieldSelect } from '@/components/site/FormField';
import SpecificationFields from '@/components/quote/steps/SpecificationFields';
import SupplyFields from '@/components/quote/steps/SupplyFields';
import { DIMENSION_TYPES, ENQUIRY_TYPES, boxStylesFor, convertUnit, withCurrent } from '@/lib/quoteOptions';

export default function PackagingStep({
  form,
  update,
  errors,
  categories,
  categoryProducts,
  carried,
  onRemoveCarried,
  onCategoryChange,
  facets,
  onUpload,
  uploading,
  uploadError,
}) {
  const [productSearch, setProductSearch] = useState('');
  const [unitPrompt, setUnitPrompt] = useState(null);

  const products = categoryProducts[form.category_slug] || [];
  const styles = useMemo(
    () => withCurrent(boxStylesFor(form.category_slug), form.box_style),
    [form.category_slug, form.box_style]
  );

  const filtered = useMemo(() => {
    const needle = productSearch.trim().toLowerCase();
    if (!needle) return products;
    return products.filter((product) => product.name.toLowerCase().includes(needle));
  }, [products, productSearch]);

  const selectedProduct = products.find((product) => product.slug === form.product_slug) || null;

  /** A unit change never silently rewrites entered dimensions. */
  const changeUnit = (next) => {
    if (next === form.unit) return;
    const hasDimensions = [form.length, form.width, form.height].some((value) => String(value || '').trim());
    if (!hasDimensions) {
      update({ unit: next });
      return;
    }
    setUnitPrompt({ from: form.unit, to: next });
  };

  const resolveUnitPrompt = (convert) => {
    if (!unitPrompt) return;
    const { from, to } = unitPrompt;
    if (convert) {
      update({
        unit: to,
        length: convertUnit(form.length, from, to),
        width: convertUnit(form.width, from, to),
        height: convertUnit(form.height, from, to),
      });
    } else {
      update({ unit: to });
    }
    setUnitPrompt(null);
  };

  const selectProduct = (slug) => {
    const product = products.find((row) => row.slug === slug);
    update({
      product_slug: slug,
      product_name: product?.name || '',
      ...(product?.category_name ? { category_name: product.category_name } : {}),
    });
  };

  return (
    <div>
      <p className="section-mark">02 / Packaging required</p>

      {carried.length > 0 && (
        <div className="mt-6 border border-border bg-secondary/50 p-4">
          <p className="tech-label">Formats carried from the catalogue</p>
          <ul className="mt-3 space-y-2">
            {carried.map((item) => (
              <li key={item.slug} className="flex items-start justify-between gap-4 text-[13px]">
                <span>
                  <span className="text-foreground">{item.name}</span>
                  {item.category_name && <span className="block text-xs text-muted-foreground">{item.category_name}</span>}
                </span>
                <button
                  type="button"
                  onClick={() => onRemoveCarried(item.slug)}
                  className="inline-flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-destructive"
                >
                  <X className="h-3.5 w-3.5" /> Remove
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
            This request covers {carried.length + (form.product_slug ? 1 : 0)} formats. The specification below applies to the
            primary format; each format is recorded on the enquiry.
          </p>
        </div>
      )}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <QuoteField id="quote-enquiry-type" label="Enquiry type">
          <select
            id="quote-enquiry-type"
            value={form.enquiry_type}
            onChange={(event) => update({ enquiry_type: event.target.value })}
            className={fieldSelect}
          >
            {ENQUIRY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </QuoteField>

        <QuoteField id="quote-category" label="Packaging category" required error={errors.category_slug}>
          <select
            id="quote-category"
            value={form.category_slug}
            onChange={(event) => onCategoryChange(event.target.value)}
            className={fieldSelect}
            aria-required="true"
          >
            <option value="">Select a category</option>
            {categories.map((category) => (
              <option key={category.slug} value={category.slug}>
                {category.name}
              </option>
            ))}
            <option value="other">Other / Not sure</option>
          </select>
        </QuoteField>

        <QuoteField id="quote-product-search" label="Search the catalogue" className="sm:col-span-2">
          <input
            id="quote-product-search"
            value={productSearch}
            onChange={(event) => setProductSearch(event.target.value)}
            className={fieldInput}
            placeholder={form.category_slug ? 'Type a product name to narrow the list' : 'Choose a category first'}
            disabled={!form.category_slug || form.category_slug === 'other'}
          />
        </QuoteField>

        <QuoteField
          id="quote-product"
          label="Specific product"
          className="sm:col-span-2"
          hint="Leave this open to let the team recommend a format from the category."
        >
          <select
            id="quote-product"
            value={form.product_slug}
            onChange={(event) => selectProduct(event.target.value)}
            className={fieldSelect}
            disabled={!form.category_slug || form.category_slug === 'other'}
          >
            <option value="">No specific product — advise me</option>
            {filtered.map((product) => (
              <option key={product.slug} value={product.slug}>
                {product.name}
              </option>
            ))}
          </select>
        </QuoteField>
      </div>

      {selectedProduct?.minimum_quantity && (
        <p className="mt-4 border-l-2 border-primary/60 pl-3 text-xs leading-relaxed text-muted-foreground">
          Recorded minimum for {selectedProduct.name}: <span className="text-foreground">{selectedProduct.minimum_quantity}</span>.
          Lower quantities are reviewed before a quotation is issued.
        </p>
      )}

      <div className="mt-8 border-t border-border pt-7">
        <div className="grid gap-5 sm:grid-cols-2">
          <QuoteField id="quote-box-style" label="Box style" hint="Styles recorded in the selected category.">
            <select
              id="quote-box-style"
              value={form.box_style}
              onChange={(event) => update({ box_style: event.target.value })}
              className={fieldSelect}
            >
              <option value="">Select a box style</option>
              {styles.map((style) => (
                <option key={style} value={style}>
                  {style}
                </option>
              ))}
            </select>
          </QuoteField>

          <QuoteField id="quote-dimension-type" label="Dimension type">
            <select
              id="quote-dimension-type"
              value={form.dimension_type}
              onChange={(event) => update({ dimension_type: event.target.value })}
              className={fieldSelect}
            >
              {DIMENSION_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </QuoteField>
        </div>

        <div className="mt-5">
          <span className="tech-label">Dimensions, if known</span>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {['length', 'width', 'height'].map((dimension) => (
              <QuoteField key={dimension} id={`quote-${dimension}`} label={dimension} error={errors[dimension]}>
                <input
                  id={`quote-${dimension}`}
                  type="number"
                  min="1"
                  step="any"
                  value={form[dimension]}
                  onChange={(event) => update({ [dimension]: event.target.value })}
                  className={fieldInput}
                  placeholder="—"
                />
              </QuoteField>
            ))}
          </div>
          <QuoteField id="quote-unit" label="Measurement unit" className="mt-4 sm:max-w-[16rem]">
            <select id="quote-unit" value={form.unit} onChange={(event) => changeUnit(event.target.value)} className={fieldSelect}>
              {['mm', 'cm', 'inches'].map((unit) => (
                <option key={unit} value={unit}>
                  {unit}
                </option>
              ))}
            </select>
          </QuoteField>

          {unitPrompt && (
            <div className="mt-4 flex flex-wrap items-center gap-3 border border-primary/40 bg-primary/[0.04] p-4">
              <TriangleAlert className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <p className="text-[13px] text-foreground">
                Convert the entered dimensions from {unitPrompt.from} to {unitPrompt.to}?
              </p>
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={() => resolveUnitPrompt(true)} className="btn-signal !px-3.5 !py-2">
                  Convert values
                </button>
                <button type="button" onClick={() => resolveUnitPrompt(false)} className="btn-ghost !px-3.5 !py-2">
                  Keep values as entered
                </button>
                <button type="button" onClick={() => setUnitPrompt(null)} className="btn-ghost !px-3.5 !py-2">
                  Cancel
                </button>
              </div>
            </div>
          )}

          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            Dimensions are optional. Approximate sizes are enough to begin — final dimensions are confirmed with the quotation.
          </p>
        </div>
      </div>

      <SpecificationFields form={form} update={update} facets={facets} />

      <SupplyFields
        form={form}
        update={update}
        errors={errors}
        onUpload={onUpload}
        uploading={uploading}
        uploadError={uploadError}
      />
    </div>
  );
}