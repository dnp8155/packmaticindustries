import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Loader2, Search, TriangleAlert } from 'lucide-react';
import PageHero from '@/components/site/PageHero';
import ProductCard from '@/components/site/ProductCard';
import CompareDialog from '@/components/site/CompareDialog';
import FilterSidebar from '@/components/catalog/FilterSidebar';
import CatalogToolbar from '@/components/catalog/CatalogToolbar';
import QuoteDock from '@/components/catalog/QuoteDock';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import {
  countProducts,
  getCategories,
  getFacetOptions,
  getPublishedProductCount,
  glyphForCategory,
  queryProducts,
} from '@/lib/catalog';
import { useSeo } from '@/lib/settings';
import { cn } from '@/lib/utils';

const PAGE_SIZE = 12;
const MAX_QUOTE_ITEMS = 5;

const listParam = (value) =>
  String(value || '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [categories, setCategories] = useState([]);
  const [facets, setFacets] = useState({});
  const [publishedCount, setPublishedCount] = useState(null);
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [cursor, setCursor] = useState(null);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [view, setView] = useState('grid');
  const [quoteItems, setQuoteItems] = useState([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [term, setTerm] = useState(searchParams.get('q') || '');

  const category = searchParams.get('category') || '';
  const sort = searchParams.get('sort') || 'recommended';
  const q = searchParams.get('q') || '';
  const applications = listParam(searchParams.get('application'));
  const materials = listParam(searchParams.get('material'));
  const constructions = listParam(searchParams.get('construction'));
  const printings = listParam(searchParams.get('printing'));

  // One key for the whole filter set, so the query effect re-runs exactly when a
  // filter actually changes.
  const filterKey = [
    q,
    category,
    sort,
    applications.join('|'),
    materials.join('|'),
    constructions.join('|'),
    printings.join('|'),
  ].join('~');

  const params = useMemo(
    () => ({ q, category, sort, applications, materials, constructions, printings }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [filterKey]
  );

  useSeo({
    title: 'Packaging Products & Box Categories — Bulk Supply',
    description:
      'Browse corrugated boxes, printed cartons, mailer boxes, food packaging, rigid boxes and industrial packaging. Filter by category, application, material and construction, then request a bulk quotation.',
    canonicalPath: '/products',
  });

  useEffect(() => {
    let alive = true;
    Promise.all([getCategories(), getFacetOptions(), getPublishedProductCount()]).then(
      ([categoryRows, facetOptions, count]) => {
        if (!alive) return;
        setCategories(categoryRows || []);
        setFacets(facetOptions || {});
        setPublishedCount(count);
      }
    );
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setError(null);
    Promise.all([queryProducts({ ...params, limit: PAGE_SIZE }), countProducts(params)])
      .then(([result, count]) => {
        if (!alive) return;
        const items = result.items || [];
        setProducts(items);
        setCursor(result.next_cursor || null);
        setHasMore(Boolean(result.has_more));
        setTotal(typeof count === 'number' ? count : items.length);
      })
      .catch((err) => {
        if (!alive) return;
        setProducts([]);
        setCursor(null);
        setHasMore(false);
        setTotal(0);
        setError(err?.message || 'The catalogue could not be read.');
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, [params, reloadKey]);

  const loadMore = async () => {
    if (!cursor) return;
    setLoadingMore(true);
    try {
      const result = await queryProducts({ ...params, limit: PAGE_SIZE, cursor });
      setProducts((current) => [...current, ...(result.items || [])]);
      setCursor(result.next_cursor || null);
      setHasMore(Boolean(result.has_more));
    } catch (err) {
      setError(err?.message || 'More products could not be loaded.');
    } finally {
      setLoadingMore(false);
    }
  };

  const setParams = (updates) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([key, value]) => {
      if (!value) next.delete(key);
      else next.set(key, value);
    });
    setSearchParams(next, { replace: true });
  };

  const selectedByGroup = {
    application: applications,
    material: materials,
    construction: constructions,
    printing: printings,
  };

  const toggleValue = (group, value) => {
    const current = selectedByGroup[group] || [];
    const next = current.includes(value) ? current.filter((item) => item !== value) : [...current, value];
    setParams({ [group]: next.join(',') });
  };

  const clearAll = () => {
    setTerm('');
    setSearchParams(new URLSearchParams(), { replace: true });
  };

  const submitSearch = (event) => {
    event.preventDefault();
    setParams({ q: term.trim() });
  };

  const activeCategory = categories.find((item) => item.slug === category);

  const chips = useMemo(() => {
    const list = [];
    if (activeCategory) list.push({ key: 'category', group: 'Category', label: activeCategory.name, kind: 'category' });
    if (q) list.push({ key: 'q', group: 'Search', label: `“${q}”`, kind: 'q' });
    applications.forEach((value) => list.push({ key: `application-${value}`, group: 'Application', label: value, kind: 'application', value }));
    materials.forEach((value) => list.push({ key: `material-${value}`, group: 'Material', label: value, kind: 'material', value }));
    constructions.forEach((value) => list.push({ key: `construction-${value}`, group: 'Construction', label: value, kind: 'construction', value }));
    printings.forEach((value) => list.push({ key: `printing-${value}`, group: 'Printing', label: value, kind: 'printing', value }));
    return list;
  }, [activeCategory, q, applications, materials, constructions, printings]);

  const removeChip = (chip) => {
    if (chip.kind === 'category') setParams({ category: '' });
    else if (chip.kind === 'q') {
      setTerm('');
      setParams({ q: '' });
    } else toggleValue(chip.kind, chip.value);
  };

  const toggleQuoteItem = (product) => {
    setQuoteItems((current) => {
      if (current.some((item) => item.id === product.id)) {
        return current.filter((item) => item.id !== product.id);
      }
      return current.length >= MAX_QUOTE_ITEMS ? current : [...current, product];
    });
  };

  const selectedFilters = {
    category: category ? [category] : [],
    application: applications,
    material: materials,
    construction: constructions,
    printing: printings,
  };

  const sidebar = (
    <FilterSidebar
      categories={categories}
      facets={facets}
      selected={selectedFilters}
      activeCount={chips.length}
      onToggle={toggleValue}
      onSetCategory={(slug) => setParams({ category: slug === category ? '' : slug })}
      onClearGroup={(group) => setParams({ [group]: '' })}
      onClearAll={clearAll}
    />
  );

  return (
    <>
      <PageHero
        eyebrow="Product catalogue"
        title="Every format. Specified in full."
        subtitle="Browse by category, material, box construction and print. Request pricing on a single format or gather several into one enquiry — every specification is confirmed in writing."
        trail={
          activeCategory
            ? [{ label: 'Products', to: '/products' }, { label: activeCategory.name }]
            : [{ label: 'Products' }]
        }
      >
        <form onSubmit={submitSearch} className="mt-9 max-w-2xl">
          <label htmlFor="catalogue-search" className="tech-label-light">
            Search the catalogue
          </label>
          <div className="mt-3 flex items-stretch border border-white/20 bg-white/[0.05] transition-colors focus-within:border-primary">
            <Search className="ml-4 h-5 w-5 shrink-0 self-center text-white/50" aria-hidden="true" />
            <input
              id="catalogue-search"
              value={term}
              onChange={(event) => setTerm(event.target.value)}
              placeholder="Search by name, size, material or board grade"
              className="h-14 w-full bg-transparent px-4 text-[15px] text-white outline-none placeholder:text-white/50"
            />
            <button type="submit" className="btn-signal m-1.5 shrink-0">
              Search
            </button>
          </div>
        </form>

        {publishedCount > 0 && (
          <p className="mt-6 font-mono text-[10.5px] uppercase tracking-[0.16em] text-white/60">
            {publishedCount} published specification{publishedCount === 1 ? '' : 's'} · {categories.length} ranges ·
            bulk &amp; repeat supply
          </p>
        )}
      </PageHero>

      <section className={cn('shell py-12 lg:py-16', quoteItems.length > 0 && 'pb-56 lg:pb-40')}>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-24">{sidebar}</div>
          </aside>

          <div className="lg:col-span-9">
            <CatalogToolbar
              total={total}
              shown={products.length}
              hasMore={hasMore}
              loading={loading}
              sort={sort}
              onSort={(value) => setParams({ sort: value })}
              view={view}
              onView={setView}
              chips={chips}
              onRemoveChip={removeChip}
              onClearAll={clearAll}
              onOpenFilters={() => setFiltersOpen(true)}
              filterCount={chips.length}
            />

            {error && !loading ? (
              <div className="sheet mt-8 p-8 lg:p-10">
                <TriangleAlert className="h-5 w-5 text-primary" aria-hidden="true" />
                <h2 className="display-sm mt-4">The catalogue could not be loaded</h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                  {error} Try again, or send us the requirement and we will identify a suitable option.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button type="button" onClick={() => setReloadKey((key) => key + 1)} className="btn-ghost">
                    Try again
                  </button>
                  <Link to="/request-quote" className="btn-signal">
                    Request a custom quote ↗
                  </Link>
                </div>
              </div>
            ) : loading ? (
              <div className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true">
                {[0, 1, 2, 3, 4, 5].map((key) => (
                  <div key={key}>
                    <div className="hatch aspect-[4/3] w-full" />
                    <div className="mt-5 space-y-3">
                      <div className="hatch h-5 w-3/4" />
                      <div className="hatch h-3 w-full" />
                      <div className="hatch h-3 w-2/3" />
                    </div>
                  </div>
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="sheet mt-8 p-8 lg:p-10">
                <p className="eyebrow text-primary">No match</p>
                <h2 className="display-sm mt-4">No formats match these filters</h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                  Packaging is often specified to the requirement rather than picked off a shelf. Clear the filters, or
                  send us the details and we will identify a suitable option.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button type="button" onClick={clearAll} className="btn-ghost">
                    Clear all filters
                  </button>
                  <Link to="/request-quote" className="btn-signal">
                    Request a custom quote ↗
                  </Link>
                </div>
              </div>
            ) : (
              <div
                className={cn(
                  'mt-8',
                  view === 'grid'
                    ? 'grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3'
                    : 'mx-auto grid max-w-xl gap-12'
                )}
              >
                {products.map((product) => (
                  <ProductCard
                    key={product.id || product.slug}
                    product={product}
                    variant={glyphForCategory(product.category_slug)}
                    onAddToQuote={toggleQuoteItem}
                    inQuote={quoteItems.some((item) => item.id === product.id)}
                  />
                ))}
              </div>
            )}

            {hasMore && !loading && !error && (
              <div className="mt-12 flex flex-col items-center gap-3">
                <button
                  type="button"
                  onClick={loadMore}
                  disabled={loadingMore}
                  className="btn-ghost disabled:opacity-60"
                >
                  {loadingMore && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                  Load more formats
                </button>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  {products.length} of {total} loaded
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <Sheet open={filtersOpen} onOpenChange={setFiltersOpen}>
        <SheetContent side="left" className="w-[88vw] max-w-sm overflow-y-auto p-6">
          <SheetHeader className="text-left">
            <SheetTitle>Refine the catalogue</SheetTitle>
          </SheetHeader>
          <div className="mt-5">{sidebar}</div>
          <div className="sticky bottom-0 -mx-6 mt-6 border-t border-border bg-background px-6 py-4">
            <button type="button" onClick={() => setFiltersOpen(false)} className="btn-signal w-full justify-center">
              {loading ? 'Show results' : `Show ${total} specification${total === 1 ? '' : 's'}`}
            </button>
          </div>
        </SheetContent>
      </Sheet>

      <QuoteDock
        items={quoteItems}
        onRemove={toggleQuoteItem}
        onClear={() => setQuoteItems([])}
        onCompare={() => setCompareOpen(true)}
      />

      <CompareDialog products={quoteItems} open={compareOpen} onOpenChange={setCompareOpen} />
    </>
  );
}