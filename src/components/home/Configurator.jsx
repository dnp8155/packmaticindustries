import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Ruler } from 'lucide-react';
import BoxGlyph from '@/components/site/BoxGlyph';
import Reveal from '@/components/site/Reveal';
import {
  APPLICATIONS,
  BOX_CONSTRUCTIONS,
  CONSTRUCTION_GLYPH,
  MATERIAL_REQUIREMENTS,
  PRINTING_REQUIREMENTS,
} from '@/lib/industrial';
import { MEASUREMENT_UNITS } from '@/lib/homeContent';
import { cn } from '@/lib/utils';

const GROUPS = [
  { key: 'construction', label: 'Box construction' },
  { key: 'dimensions', label: 'Dimensions' },
  { key: 'material', label: 'Material requirement' },
  { key: 'printing', label: 'Printing' },
  { key: 'quantity', label: 'Order quantity' },
  { key: 'application', label: 'Application' },
];

function OptionRow({ options, value, onSelect }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => {
        const label = typeof option === 'string' ? option : option.label;
        const selected = value === label;
        return (
          <button
            key={label}
            type="button"
            onClick={() => onSelect(label)}
            aria-pressed={selected}
            className={cn(
              'border px-3.5 py-2 font-mono text-[10.5px] uppercase tracking-[0.16em] transition-colors',
              selected
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-white/18 text-white/70 hover:border-white/40 hover:text-white'
            )}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}

/**
 * 04 / Box Configurator — a specification console rather than a web form.
 * Every selection is carried into the existing quotation workflow.
 */
export default function Configurator() {
  const navigate = useNavigate();
  const [selection, setSelection] = useState({
    construction: 'Corrugated',
    length: '',
    width: '',
    height: '',
    unit: 'mm',
    material: 'Standard',
    printing: 'Unprinted',
    quantity: '',
    application: 'Shipping',
  });

  const update = (patch) => setSelection((current) => ({ ...current, ...patch }));

  const preview = useMemo(() => {
    const length = Number(selection.length) || 300;
    const height = Number(selection.height) || 200;
    const ratio = Math.min(Math.max(length / height, 0.62), 1.9);
    return {
      width: `${Math.round(190 * Math.min(ratio, 1.35))}px`,
      height: `${Math.round(190 / Math.max(ratio * 0.82, 0.62))}px`,
    };
  }, [selection.length, selection.height]);

  const submit = () => {
    const material = MATERIAL_REQUIREMENTS.find((item) => item.label === selection.material);
    const printing = PRINTING_REQUIREMENTS.find((item) => item.label === selection.printing);
    const params = new URLSearchParams({
      box_type: selection.construction,
      intended_use: selection.application,
      length: selection.length,
      width: selection.width,
      height: selection.height,
      unit: selection.unit,
      strength: material?.quoteValue || '',
      quantity: selection.quantity,
      printing: printing?.quoteValue || '',
      source: 'configurator',
    });
    navigate(`/request-quote?${params.toString()}`);
  };

  const summary = [
    ['Construction', selection.construction],
    ['Dimensions', `${selection.length || '—'} × ${selection.width || '—'} × ${selection.height || '—'} ${selection.unit}`],
    ['Material', selection.material],
    ['Printing', selection.printing],
    ['Quantity', selection.quantity || '—'],
    ['Application', selection.application],
  ];

  return (
    <section id="configurator" className="surface-concrete border-b border-border py-16 lg:py-24">
      <div className="shell">
        <Reveal>
          <p className="section-mark">05 / Box Explorer</p>
          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 className="display-lg lg:col-span-6">Specify your box.</h2>
            <p className="max-w-xl text-[1.0625rem] leading-relaxed text-muted-foreground lg:col-span-6">
              Start with the dimensions and requirements. We&apos;ll help you identify the appropriate packaging
              solution.
            </p>
          </div>
        </Reveal>

        <Reveal className="mt-14">
          <div className="grid border border-border bg-void lg:grid-cols-12">
            {/* Controls */}
            <div className="border-b border-white/10 p-6 lg:col-span-7 lg:border-b-0 lg:border-r lg:p-9">
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                {GROUPS.map((group, index) => (
                  <span key={group.key} className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/35">
                    {String(index + 1).padStart(2, '0')} {group.label}
                  </span>
                ))}
              </div>

              <div className="mt-8 space-y-7">
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-white/50">Box construction</p>
                  <div className="mt-3">
                    <OptionRow
                      options={BOX_CONSTRUCTIONS}
                      value={selection.construction}
                      onSelect={(construction) => update({ construction })}
                    />
                  </div>
                </div>

                <div>
                  <p className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.2em] text-white/50">
                    <Ruler className="h-3.5 w-3.5" /> Dimensions
                  </p>
                  <div className="mt-3 grid grid-cols-3 gap-3">
                    {[
                      ['Length', 'length'],
                      ['Width', 'width'],
                      ['Height', 'height'],
                    ].map(([label, key]) => (
                      <label key={key} className="block">
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">{label}</span>
                        <input
                          type="number"
                          min="1"
                          inputMode="numeric"
                          value={selection[key]}
                          onChange={(event) => update({ [key]: event.target.value })}
                          placeholder="0"
                          className="mt-2 h-12 w-full border border-white/18 bg-white/[0.04] px-3 font-display text-lg font-medium text-white outline-none focus:border-primary"
                        />
                      </label>
                    ))}
                  </div>
                  <div className="mt-3">
                    <OptionRow options={MEASUREMENT_UNITS} value={selection.unit} onSelect={(unit) => update({ unit })} />
                  </div>
                </div>

                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-white/50">Material requirement</p>
                  <div className="mt-3">
                    <OptionRow
                      options={MATERIAL_REQUIREMENTS}
                      value={selection.material}
                      onSelect={(material) => update({ material })}
                    />
                  </div>
                </div>

                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-white/50">Printing</p>
                  <div className="mt-3">
                    <OptionRow
                      options={PRINTING_REQUIREMENTS}
                      value={selection.printing}
                      onSelect={(printing) => update({ printing })}
                    />
                  </div>
                </div>

                <div className="grid gap-7 sm:grid-cols-2">
                  <label className="block">
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-white/50">Order quantity</span>
                    <input
                      type="number"
                      min="1"
                      inputMode="numeric"
                      value={selection.quantity}
                      onChange={(event) => update({ quantity: event.target.value })}
                      placeholder="e.g. 5000"
                      className="mt-3 h-12 w-full border border-white/18 bg-white/[0.04] px-3 font-display text-lg font-medium text-white outline-none focus:border-primary"
                    />
                  </label>
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-white/50">Application</p>
                    <div className="mt-3">
                      <OptionRow options={APPLICATIONS} value={selection.application} onSelect={(application) => update({ application })} />
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-4 border-t border-white/10 pt-7">
                <button type="button" onClick={submit} className="btn-signal">
                  Send Specifications ↗
                </button>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">
                  Carried into the quotation workflow
                </span>
              </div>
            </div>

            {/* Live preview */}
            <div className="relative grid place-items-center p-8 lg:col-span-5 lg:p-10">
              <div aria-hidden="true" className="absolute inset-0 grid-field-dark opacity-60" />
              <div className="relative w-full max-w-xs">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">Preview · not to scale</p>

                <div className="mt-8 grid h-[260px] place-items-center">
                  <div style={{ width: preview.width, height: preview.height, transition: 'all 600ms cubic-bezier(0.22, 1, 0.36, 1)' }}>
                    <BoxGlyph
                      variant={CONSTRUCTION_GLYPH[selection.construction] || 'corrugated'}
                      className="h-full w-full drop-shadow-2xl"
                      label={`${selection.construction} packaging preview`}
                    />
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/12 pt-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">Length</span>
                  <span className="font-mono text-[11px] text-white/80">
                    {selection.length || '—'} {selection.unit}
                  </span>
                </div>
                <div className="mt-2 flex items-center justify-between border-t border-white/12 pt-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">Height</span>
                  <span className="font-mono text-[11px] text-white/80">
                    {selection.height || '—'} {selection.unit}
                  </span>
                </div>

                <dl className="mt-7 space-y-2">
                  {summary.map(([label, value]) => (
                    <div key={label} className="flex items-center justify-between gap-4 border-b border-white/10 pb-2">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/40">{label}</dt>
                      <dd className="text-right text-[12.5px] font-medium text-white/85">{value}</dd>
                    </div>
                  ))}
                </dl>

                <p className="mt-5 text-[11px] leading-relaxed text-white/40">
                  Preview only, not to scale. Your structure is drawn to size before production.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}