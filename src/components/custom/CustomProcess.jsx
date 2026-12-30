import Reveal from '@/components/site/Reveal';

/**
 * 06 — from brief to packaging solution. Four stages, ruled horizontally on a
 * wide screen and as a vertical timeline on a phone. No turnaround time,
 * production capacity or delivery schedule is promised anywhere here.
 */
const STAGES = [
  {
    step: '01',
    title: 'Share your requirements',
    body: 'Describe your product, dimensions, quantity and preferred appearance. A partial brief is enough to begin.',
  },
  {
    step: '02',
    title: 'Specification review',
    body: 'The team reviews the brief and identifies the information that needs clarification before anything is specified.',
  },
  {
    step: '03',
    title: 'Quotation and confirmation',
    body: 'The team confirms the suitable options, the pricing basis and the production requirements in writing.',
  },
  {
    step: '04',
    title: 'Order coordination',
    body: 'Proceed according to the approved quotation and the terms agreed with our team.',
  },
];

export default function CustomProcess() {
  return (
    <section className="surface-obsidian relative overflow-hidden py-20 text-void-foreground lg:py-28">
      <div aria-hidden="true" className="absolute inset-0 grid-field-dark opacity-60" />
      <div className="shell relative">
        <Reveal>
          <p className="section-mark">05 / How custom packaging works</p>
          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 className="display-lg text-white lg:col-span-6">
              From your brief
              <br />
              to a packaging solution.
            </h2>
            <p className="max-w-xl text-[1.0625rem] leading-relaxed text-white/65 lg:col-span-6">
              Four stages, and you only have to be certain about the first one. Everything after it is worked through with
              our team.
            </p>
          </div>
        </Reveal>

        <ol className="relative mt-14 grid gap-10 lg:grid-cols-4 lg:gap-8">
          <span aria-hidden="true" className="absolute left-0 right-0 top-6 hidden h-px bg-white/15 lg:block" />

          {STAGES.map((stage, index) => (
            <Reveal
              as="li"
              key={stage.step}
              delay={index * 70}
              className="relative grid grid-cols-[auto_1fr] gap-5 lg:block"
            >
              <span className="relative z-10 grid h-12 w-12 place-items-center border border-primary bg-void font-mono text-[11px] tracking-[0.14em] text-primary lg:h-14 lg:w-14">
                {stage.step}
              </span>
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-6 top-12 w-px bg-white/15 lg:hidden"
              />
              <div className="lg:mt-7">
                <h3 className="display-sm text-white">{stage.title}</h3>
                <p className="mt-2.5 text-[14px] leading-relaxed text-white/60">{stage.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-12" delay={80}>
          <p className="max-w-3xl border-t border-white/12 pt-7 text-[12.5px] leading-relaxed text-white/60">
            Timelines, production capacity and delivery schedules are agreed against your specific requirement — nothing on
            this page constitutes a promise of a date, a price or a production capability.
          </p>
        </Reveal>
      </div>
    </section>
  );
}