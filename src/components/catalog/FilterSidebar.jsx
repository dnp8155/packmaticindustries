import FilterGroup from '@/components/catalog/FilterGroup';

const toOptions = (values = []) => values.map((value) => ({ value, label: value }));

/**
 * The catalogue's five filter groups. Category is a single choice — it maps to
 * the category pages and to the `category` link used elsewhere on the site — and
 * every other group accepts several values at once.
 */
export default function FilterSidebar({
  categories = [],
  facets = {},
  selected = {},
  onToggle,
  onSetCategory,
  onClearGroup,
  onClearAll,
  activeCount = 0,
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <p className="eyebrow text-muted-foreground">Refine</p>
        {activeCount > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className="font-mono text-[10px] uppercase tracking-[0.16em] text-primary transition-colors hover:text-foreground"
          >
            Clear all ({activeCount})
          </button>
        )}
      </div>

      <div className="mt-2 border-t border-border">
        <FilterGroup
          label="Category"
          single
          defaultOpen
          options={categories.map((category) => ({ value: category.slug, label: category.name }))}
          selected={selected.category || []}
          onToggle={onSetCategory}
          onClear={() => onSetCategory('')}
        />
        <FilterGroup
          label="Application"
          searchable
          options={toOptions(facets.applications)}
          selected={selected.application || []}
          onToggle={(value) => onToggle('application', value)}
          onClear={() => onClearGroup('application')}
        />
        <FilterGroup
          label="Material"
          options={toOptions(facets.materials)}
          selected={selected.material || []}
          onToggle={(value) => onToggle('material', value)}
          onClear={() => onClearGroup('material')}
        />
        <FilterGroup
          label="Box construction"
          options={toOptions(facets.constructions)}
          selected={selected.construction || []}
          onToggle={(value) => onToggle('construction', value)}
          onClear={() => onClearGroup('construction')}
        />
        <FilterGroup
          label="Printing options"
          searchable
          options={toOptions(facets.printings)}
          selected={selected.printing || []}
          onToggle={(value) => onToggle('printing', value)}
          onClear={() => onClearGroup('printing')}
        />
      </div>
    </div>
  );
}