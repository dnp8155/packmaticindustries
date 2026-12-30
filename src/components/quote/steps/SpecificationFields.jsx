import QuoteField from '@/components/quote/QuoteField';
import { fieldInput, fieldSelect } from '@/components/site/FormField';
import { FINISHING_CHOICES, PRINTING_CHOICES, STRENGTH_CHOICES, withCurrent } from '@/lib/quoteOptions';

const RECOMMEND = 'Not sure — recommend an option';

/**
 * Material and construction options come from the live catalogue, so the form
 * only offers board grades that a published product actually carries.
 */
export default function SpecificationFields({ form, update, facets }) {
  const materials = withCurrent(facets.materials || [], form.material);
  const constructions = withCurrent(facets.constructions || [], form.ply);
  const strengths = withCurrent(STRENGTH_CHOICES, form.strength);
  const printings = withCurrent(PRINTING_CHOICES, form.printing);
  const finishings = withCurrent(FINISHING_CHOICES, form.finishing);

  return (
    <>
      <div className="mt-8 border-t border-border pt-7">
        <p className="tech-label text-primary">Material &amp; construction</p>
        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          <QuoteField id="quote-material" label="Material preference" hint="Board materials recorded in the catalogue.">
            {materials.length > 0 ? (
              <select
                id="quote-material"
                value={form.material}
                onChange={(event) => update({ material: event.target.value })}
                className={fieldSelect}
              >
                <option value="">Select a material</option>
                {materials.map((material) => (
                  <option key={material} value={material}>
                    {material}
                  </option>
                ))}
                <option value={RECOMMEND}>{RECOMMEND}</option>
              </select>
            ) : (
              <input
                id="quote-material"
                value={form.material}
                onChange={(event) => update({ material: event.target.value })}
                className={fieldInput}
                placeholder="Describe the board you have in mind"
              />
            )}
          </QuoteField>

          <QuoteField id="quote-ply" label="Ply / wall construction" hint="Constructions recorded in the catalogue.">
            {constructions.length > 0 ? (
              <select
                id="quote-ply"
                value={form.ply}
                onChange={(event) => update({ ply: event.target.value })}
                className={fieldSelect}
              >
                <option value="">Select a construction</option>
                {constructions.map((construction) => (
                  <option key={construction} value={construction}>
                    {construction}
                  </option>
                ))}
                <option value={RECOMMEND}>{RECOMMEND}</option>
              </select>
            ) : (
              <input
                id="quote-ply"
                value={form.ply}
                onChange={(event) => update({ ply: event.target.value })}
                className={fieldInput}
                placeholder="e.g. 3 ply, 5 ply"
              />
            )}
          </QuoteField>

          <QuoteField id="quote-gsm" label="GSM / board specification">
            <input
              id="quote-gsm"
              value={form.gsm}
              onChange={(event) => update({ gsm: event.target.value })}
              className={fieldInput}
              placeholder="e.g. 120 GSM liner"
            />
          </QuoteField>

          <QuoteField id="quote-strength" label="Material strength preference">
            <select
              id="quote-strength"
              value={form.strength}
              onChange={(event) => update({ strength: event.target.value })}
              className={fieldSelect}
            >
              <option value="">Select a preference</option>
              {strengths.map((choice) => (
                <option key={choice} value={choice}>
                  {choice}
                </option>
              ))}
            </select>
          </QuoteField>
        </div>
      </div>

      <div className="mt-8 border-t border-border pt-7">
        <p className="tech-label text-primary">Printing &amp; finishing</p>
        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          <QuoteField id="quote-printing" label="Printing requirement">
            <select
              id="quote-printing"
              value={form.printing}
              onChange={(event) => update({ printing: event.target.value })}
              className={fieldSelect}
            >
              <option value="">Select a printing option</option>
              {printings.map((choice) => (
                <option key={choice} value={choice}>
                  {choice}
                </option>
              ))}
            </select>
          </QuoteField>

          <QuoteField id="quote-finishing" label="Finishing requirement">
            <select
              id="quote-finishing"
              value={form.finishing}
              onChange={(event) => update({ finishing: event.target.value })}
              className={fieldSelect}
            >
              <option value="">Select a finishing option</option>
              {finishings.map((choice) => (
                <option key={choice} value={choice}>
                  {choice}
                </option>
              ))}
            </select>
          </QuoteField>
        </div>
      </div>
    </>
  );
}