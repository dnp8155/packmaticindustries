import { useEffect, useState } from 'react';
import IndustriesHero from '@/components/industries/IndustriesHero';
import IndustrySelector from '@/components/industries/IndustrySelector';
import IndustryStory from '@/components/industries/IndustryStory';
import SpecificationIntelligence from '@/components/industries/SpecificationIntelligence';
import IndustryProducts from '@/components/industries/IndustryProducts';
import RequirementBuilder from '@/components/industries/RequirementBuilder';
import ApplicationPanels from '@/components/industries/ApplicationPanels';
import IndustriesCta from '@/components/industries/IndustriesCta';
import Reveal from '@/components/site/Reveal';
import { getCategories, getIndustries } from '@/lib/catalog';
import { useSeo } from '@/lib/settings';

/**
 * Industries — the sector command centre. One selection flows through the whole
 * page: the strip, the selector panel, the specification questions and the
 * formats shown from the live catalogue.
 */
export default function Industries() {
  const [industries, setIndustries] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeSlug, setActiveSlug] = useState('');

  useSeo({
    title: 'Packaging by Industry — Food, Pharma, E-commerce & Industrial',
    description:
      'How packaging requirements differ across food, e-commerce, FMCG, pharma, cosmetics, electronics, manufacturing, retail and industrial supply.',
    canonicalPath: '/industries',
  });

  useEffect(() => {
    let alive = true;
    Promise.all([getIndustries(), getCategories()])
      .then(([industryRows, categoryRows]) => {
        if (!alive) return;
        setIndustries(industryRows || []);
        setCategories(categoryRows || []);
        setActiveSlug((industryRows || [])[0]?.slug || '');
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, []);

  // A hash link from elsewhere on the site opens the page on that sector.
  useEffect(() => {
    if (loading || !window.location.hash) return;
    const slug = decodeURIComponent(window.location.hash.slice(1));
    if (industries.some((industry) => industry.slug === slug)) setActiveSlug(slug);
    const target = document.getElementById(slug);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [loading, industries]);

  const scrollToId = (id) => {
    const node = document.getElementById(id);
    if (node) node.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSelect = (slug, options = {}) => {
    if (!slug) return;
    setActiveSlug(slug);
    if (options.scroll) scrollToId(slug);
  };

  const active = industries.find((industry) => industry.slug === activeSlug) || industries[0] || null;

  return (
    <>
      <IndustriesHero industries={industries} activeSlug={active?.slug} onSelect={handleSelect} />

      {loading ? (
        <div className="shell grid gap-6 py-20 lg:grid-cols-2" aria-busy="true">
          {[0, 1, 2, 3].map((key) => (
            <div key={key} className="hatch h-72" />
          ))}
        </div>
      ) : (
        <>
          <IndustrySelector
            industries={industries}
            categories={categories}
            active={active}
            onSelect={(slug) => handleSelect(slug)}
          />

          <section id="industry-experiences" className="scroll-mt-28 border-b border-border bg-card py-20 lg:py-28">
            <div className="shell">
              <Reveal>
                <p className="section-mark">03 / Industry experiences</p>
                <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end">
                  <h2 className="display-lg lg:col-span-6">
                    Every sector asks
                    <br />
                    different questions.
                  </h2>
                  <p className="max-w-xl text-[1.0625rem] leading-relaxed text-muted-foreground lg:col-span-6">
                    Ten briefs, set out one by one — what each sector has to settle, what our team confirms with you, and the
                    formats that answer it. Nothing here is a quoted specification.
                  </p>
                </div>
              </Reveal>
            </div>
          </section>

          {industries.map((industry, index) => (
            <IndustryStory
              key={industry.slug}
              industry={industry}
              index={index}
              active={industry.slug === active?.slug}
            />
          ))}

          <SpecificationIntelligence active={active} onBuild={() => scrollToId('requirement-builder')} />
          <IndustryProducts active={active} categories={categories} />
          <RequirementBuilder industries={industries} categories={categories} activeSlug={active?.slug} />
          <ApplicationPanels />
          <IndustriesCta />
        </>
      )}
    </>
  );
}