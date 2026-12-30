import Reveal from '@/components/site/Reveal';
import CapabilitySheet from '@/components/about/CapabilitySheet';
import { CAPABILITIES } from '@/lib/aboutContent';
import { companyName } from '@/lib/brand';
import { useSiteSettings } from '@/lib/settings';

/** 03 — what the business actually helps a buyer source. */
export default function CapabilityGrid() {
  const name = companyName(useSiteSettings());

  return (
    <section className="surface-obsidian relative overflow-hidden border-b border-white/10 text-void-foreground">
      <div aria-hidden="true" className="absolute inset-0 grid-field-dark opacity-60" />

      <div className="shell relative py-20 lg:py-28">
        <Reveal>
          <p className="section-mark">03 / Capabilities</p>
          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
            <h2 className="display-lg text-white lg:col-span-6">What we supply.</h2>
            <p className="text-[1.0625rem] leading-relaxed text-white/65 lg:col-span-5 lg:col-start-8">
              Six areas of packaging {name} coordinates for businesses — each one a route into the catalogue or into the
              configuration studio.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-x-8 gap-y-12 lg:grid-cols-12">
          {CAPABILITIES.map((capability, index) => (
            <CapabilitySheet key={capability.number} capability={capability} delay={index * 50} />
          ))}
        </div>
      </div>
    </section>
  );
}