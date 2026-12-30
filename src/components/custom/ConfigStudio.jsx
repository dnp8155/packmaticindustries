import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Send } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import BoxPreview from '@/components/custom/BoxPreview';
import Reveal from '@/components/site/Reveal';
import StyleStep from './studio/StyleStep';
import DimensionsStep from './studio/DimensionsStep';
import MaterialsStep from './studio/MaterialsStep';
import AppearanceStep from './studio/AppearanceStep';
import QuantityStep from './studio/QuantityStep';
import ReviewStep from './studio/ReviewStep';
import {
  STUDIO_STEPS,
  buildStudioParams,
  convertUnit,
  findMaterial,
  findPrinting,
  findStyle,
  findWall,
  validateDimensions,
} from '@/lib/boxStudio';
import { cn } from '@/lib/utils';

const EMPTY = {
  style: '',
  length: '',
  width: '',
  height: '',
  unit: 'mm',
  dimensionBasis: 'External dimensions',
  material: '',
  wall: '',
  gsm: '',
  printing: '',
  finishing: '',
  quantity: '',
  quantityBasis: 'One-time requirement',
  deliveryLocation: '',
  product: '',
  application: '',
  handling: '',
  inserts: '',
  supplyNotes: '',
  attachmentUri: '',
  attachmentName: '',
  name: '',
  company: '',
  email: '',
  phone: '',
};

/** Which errors belong to which step, so a passing step clears its own stale ones. */
const STEP_ERROR_KEYS = {
  0: ['style'],
  1: ['dimensions'],
  4: ['quantity'],
  5: ['name', 'email', 'phone'],
};

const scrollToStudio = () => {
  const node = document.getElementById('config-studio');
  if (node) node.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

/**
 * 02 — the packaging configuration studio. Six steps, a live illustrative
 * preview, and a hand-off that carries the whole configuration into the
 * existing quotation workflow rather than duplicating it.
 */
export default function ConfigStudio({ categories = [], seed }) {
  const navigate = useNavigate();
  const [state, setState] = useState(EMPTY);
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState({});
  const [uploading, setUploading] = useState(false);

  const patch = (values) => setState((current) => ({ ...current, ...values }));

  // The style explorer and the material lab hand their selection in here.
  useEffect(() => {
    if (!seed?.n) return;
    setState((current) => ({ ...current, ...seed.patch }));
  }, [seed?.n]);

  const changeUnit = (unit) => {
    setState((current) => ({
      ...current,
      unit,
      length: convertUnit(current.length, current.unit, unit),
      width: convertUnit(current.width, current.unit, unit),
      height: convertUnit(current.height, current.unit, unit),
    }));
  };

  const validate = (target) => {
    const next = {};
    if (target === 0 && !state.style) next.style = 'Choose a box style, or pick Other / Not Sure.';
    if (target === 1) {
      const dimensionError = validateDimensions(state);
      if (dimensionError) next.dimensions = dimensionError;
    }
    if (target === 4) {
      const quantity = Number(state.quantity);
      if (!state.quantity || !Number.isFinite(quantity) || quantity <= 0) {
        next.quantity = 'Enter an approximate quantity — we confirm volumes at quotation.';
      }
    }
    if (target === 5) {
      if (!state.name.trim()) next.name = 'Please enter your name';
      if (!/^\S+@\S+\.\S+$/.test(state.email.trim())) next.email = 'Enter a valid business email';
      if (state.phone.replace(/\D/g, '').length < 8) next.phone = 'Enter a contactable phone number';
    }
    setErrors((current) => {
      const merged = { ...current };
      (STEP_ERROR_KEYS[target] || []).forEach((key) => delete merged[key]);
      return { ...merged, ...next };
    });
    return Object.keys(next).length === 0;
  };

  const goTo = (target) => {
    if (target > step && !validate(step)) return;
    setStep(target);
    scrollToStudio();
  };

  const upload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > 8 * 1024 * 1024) {
      setErrors((current) => ({ ...current, attachment: 'Please upload a file under 8 MB' }));
      return;
    }
    setUploading(true);
    setErrors((current) => {
      const merged = { ...current };
      delete merged.attachment;
      return merged;
    });
    try {
      const { file_uri } = await base44.integrations.Core.UploadPrivateFile({ file });
      patch({ attachmentUri: file_uri, attachmentName: file.name });
    } catch (error) {
      setErrors((current) => ({
        ...current,
        attachment: 'The file could not be uploaded. You can also email it to us after submitting.',
      }));
    } finally {
      setUploading(false);
    }
  };

  const handOff = () => {
    const order = [0, 1, 4, 5];
    const results = order.map((target) => ({ target, ok: validate(target) }));
    const failing = results.find((result) => !result.ok);
    if (failing) {
      setStep(failing.target);
      scrollToStudio();
      return;
    }
    navigate(`/request-quote?${buildStudioParams(state, categories).toString()}`);
  };

  const style = findStyle(state.style);
  const material = findMaterial(state.material);
  const wall = findWall(state.wall);
  const printing = findPrinting(state.printing);

  const registers = [
    ['Style', style?.label],
    ['Material', material?.label],
    ['Wall', wall?.label],
    ['Printing', printing?.label],
    ['Finishing', state.finishing],
    ['Quantity', state.quantity ? Number(state.quantity).toLocaleString('en-IN') : ''],
  ];

  const stepContent = () => {
    if (step === 0) return <StyleStep state={state} patch={patch} categories={categories} error={errors.style} />;
    if (step === 1) return <DimensionsStep state={state} patch={patch} onUnitChange={changeUnit} error={errors.dimensions} />;
    if (step === 2) return <MaterialsStep state={state} patch={patch} />;
    if (step === 3) return <AppearanceStep state={state} patch={patch} />;
    if (step === 4) return <QuantityStep state={state} patch={patch} error={errors.quantity} />;
    return (
      <ReviewStep
        state={state}
        patch={patch}
        errors={errors}
        onEdit={(target) => goTo(target)}
        onUpload={upload}
        uploading={uploading}
        fileName={state.attachmentName}
      />
    );
  };

  return (
    <section id="config-studio" className="scroll-mt-24 surface-concrete border-b border-border py-20 lg:py-28">
      <div className="shell">
        <Reveal>
          <p className="section-mark">02 / Packaging configuration studio</p>
          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 className="display-lg lg:col-span-6">
              Specify your
              <br />
              packaging.
            </h2>
            <p className="max-w-xl text-[1.0625rem] leading-relaxed text-muted-foreground lg:col-span-6">
              Six steps from structure to brief. The preview follows your selections, every technical decision accepts
              &ldquo;not sure&rdquo;, and nothing is quoted or promised here — the team reviews the brief and responds.
            </p>
          </div>
        </Reveal>

        <Reveal className="mt-12" delay={60}>
          <div className="grid border border-border bg-card lg:grid-cols-12">
            {/* Preview — above the step on mobile, alongside it on desktop. */}
            <div className="order-1 border-b border-border bg-void lg:order-2 lg:col-span-5 lg:border-b-0 lg:border-l">
              <div className="p-6 lg:sticky lg:top-24 lg:p-8">
                <div className="flex items-center justify-between gap-4 border-b border-white/12 pb-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/60">Live preview</span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary">
                    {style ? style.label : 'Structure not chosen'}
                  </span>
                </div>

                <div className="mt-5">
                  <BoxPreview
                    styleKey={state.style}
                    materialKey={material?.glyph}
                    printingKey={state.printing}
                    finishing={state.finishing}
                    length={state.length}
                    width={state.width}
                    height={state.height}
                    unit={state.unit}
                  />
                </div>

                <dl className="mt-5 border-t border-white/12">
                  {registers.map(([label, value]) => (
                    <div key={label} className="flex items-center justify-between gap-4 border-b border-white/10 py-2.5 last:border-b-0">
                      <dt className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-white/45">{label}</dt>
                      <dd className="text-right text-[12.5px] text-white/85">{value || '—'}</dd>
                    </div>
                  ))}
                </dl>

                <p className="mt-5 text-[11.5px] leading-relaxed text-white/60">
                  Illustrative visualization only — not a production drawing, and not to scale. Structure, board and
                  tolerances are confirmed on your specification sheet.
                </p>
              </div>
            </div>

            {/* Configuration panel */}
            <div className="order-2 flex flex-col lg:order-1 lg:col-span-7">
              <div className="border-b border-border p-5 lg:px-9">
                <div className="flex flex-wrap gap-2">
                  {STUDIO_STEPS.map((item, index) => (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => goTo(index)}
                      aria-current={index === step}
                      className={cn(
                        'px-3 py-2 font-mono text-[9.5px] uppercase tracking-[0.16em] transition-colors',
                        index === step ? 'bg-void text-void-foreground' : 'bg-secondary text-muted-foreground hover:text-foreground'
                      )}
                    >
                      {String(index + 1).padStart(2, '0')} · {item.label}
                    </button>
                  ))}
                </div>
                <div className="mt-4 h-0.5 w-full bg-secondary">
                  <div
                    className="h-full bg-primary transition-[width] duration-500 ease-out"
                    style={{ width: `${((step + 1) / STUDIO_STEPS.length) * 100}%` }}
                  />
                </div>
              </div>

              <div className="flex-1 p-6 lg:p-9">{stepContent()}</div>

              <div className="flex items-center justify-between gap-3 border-t border-border p-5 lg:px-9">
                <button
                  type="button"
                  onClick={() => goTo(Math.max(0, step - 1))}
                  disabled={step === 0}
                  className="btn-ghost inline-flex items-center gap-2 disabled:opacity-40"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </button>
                {step < STUDIO_STEPS.length - 1 ? (
                  <button type="button" onClick={() => goTo(step + 1)} className="btn-steel inline-flex items-center gap-2">
                    Continue
                    <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button type="button" onClick={handOff} className="btn-signal inline-flex items-center gap-2">
                    <Send className="h-4 w-4" />
                    Request quotation
                  </button>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}