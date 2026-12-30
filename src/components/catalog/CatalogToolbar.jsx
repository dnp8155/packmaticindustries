import { LayoutGrid, List, SlidersHorizontal, X } from 'lucide-react';
import { CATEGORY_SORTS } from '@/lib/homeContent';
import { cn } from '@/lib/utils';

/**
 * Catalogue toolbar: the true result count, the applied filters as removable
 * chips, sorting, view density and the entry point to the mobile filter drawer.
 */
export default function CatalogToolbar({
  total = 0,
  shown = 0,
  hasMore = false,
  loading = false,
  sort,
  onSort,
  view,
  onView,
  chips = [],
  onRemoveChip,
  onClearAll,
  onOpenFilters,
  filterCount = 0,
}) {
  return (
    <div className="border-b border-border pb-4">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted-foreground">
          {loading ? (
            'Reading catalogue'
          ) : (
            <>
              <span className="text-foreground">{total}</span> specification{total === 1 ? '' : 's'}
              {hasMore && <span className="text-foreground"> · {shown} loaded</span>}
            </>
          )}
        </p>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenFilters}
            className="btn-ghost !px-4 !py-2.5 lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            Filters{filterCount > 0 ? ` (${filterCount})` : ''}
          </button>

          <label className="sr-only" htmlFor="catalogue-sort">
            Sort products
          </label>
          <select
            id="catalogue-sort"
            value={sort}
            onChange={(event) => onSort(event.target.value)}
            className="h-10 border border-input bg-card px-3 text-[13px]"
          >
            {CATEGORY_SORTS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <div className="hidden items-center border border-border p-1 sm:flex">
            <button
              type="button"
              onClick={() => onView('grid')}
              aria-label="Grid view"
              aria-pressed={view === 'grid'}
              className={cn('grid h-8 w-8 place-items-center transition-colors', view === 'grid' && 'bg-void text-void-foreground')}
            >
              <LayoutGrid className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onView('list')}
              aria-label="List view"
              aria-pressed={view === 'list'}
              className={cn('grid h-8 w-8 place-items-center transition-colors', view === 'list' && 'bg-void text-void-foreground')}
            >
              <List className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {chips.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {chips.map((chip) => (
            <button
              key={chip.key}
              type="button"
              onClick={() => onRemoveChip(chip)}
              className="inline-flex items-center gap-2 border border-border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
            >
              <span className="text-foreground/60">{chip.group}</span>
              {chip.label}
              <X className="h-3 w-3" aria-hidden="true" />
            </button>
          ))}
          <button
            type="button"
            onClick={onClearAll}
            className="font-mono text-[10px] uppercase tracking-[0.16em] text-primary transition-colors hover:text-foreground"
          >
            Clear all
          </button>
        </div>
      )}
    </div>
  );
}