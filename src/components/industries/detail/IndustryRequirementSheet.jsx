import { editorialFor } from '@/lib/industries';

/** Requirement register — what the sector records, and what our team confirms. */
export default function IndustryRequirementSheet({ industry }) {
  const editorial = editorialFor(industry.slug);
  const needs = (industry.needs || []).filter(Boolean);

  return (
    <section className="border-b border-border bg-background py-16 lg:py-24">
      <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-4">
          <p className="section-mark">01 / Requirements</p>
          <h2 className="display-md mt-6">What this sector has to settle.</h2>
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-muted-foreground">
            Every requirement is reviewed with you and confirmed in writing before anything is quoted.
          </p>
        </div>

        <div className="lg:col-span-8">
          <div className="sheet">
            <div className="sheet-head">
              <span>Requirement register</span>
              <span>{industry.name}</span>
            </div>

            <div className="grid sm:grid-cols-2">
              <div className="p-5 sm:border-r sm:border-border">
                <p className="tech-label">Recorded sector needs</p>
                <ul className="mt-4 space-y-3">
                  {needs.map((item) => (
                    <li key={item} className="flex gap-3 text-[13.5px] leading-relaxed text-foreground/80">
                      <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 bg-primary" />
                      {item}
                    </li>
                  ))}
                  {needs.length === 0 && (
                    <li className="text-[13.5px] text-muted-foreground">
                      Sector needs are added by our team per enquiry.
                    </li>
                  )}
                </ul>
              </div>

              <div className="border-t border-border p-5 sm:border-t-0">
                <p className="tech-label">Points we confirm</p>
                <ul className="mt-4 space-y-3">
                  {editorial.considerations.map((item) => (
                    <li key={item} className="flex gap-3 text-[13.5px] leading-relaxed text-foreground/80">
                      <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 bg-steel" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {editorial.confirm && (
            <p className="mt-6 border-l-2 border-primary pl-4 text-[13.5px] leading-relaxed text-muted-foreground">
              {editorial.confirm}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}