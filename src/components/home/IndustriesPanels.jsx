import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import IndustryPanel from '@/components/home/IndustryPanel';
import Reveal from '@/components/site/Reveal';
import { getCategories, getIndustries } from '@/lib/catalog';

/** The six applications the plant is asked for most, in the order they run. */
const FEATURED_SLUGS = [
  'ecommerce-d2c',
  'food-beverage',
  'agriculture-seeds',
  'fmcg',
  'retail-gifts',
  'industrial-supply',
];

/**
 * 06 / Industries — each application gets its own plate, its own requirement
 * note and links to the ranges that answer it, rather than one repeated row.
 */
export default function IndustriesPanels() {
  const [industries, setIndustries] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    let alive = true;
    getIndustries().then((rows) => alive && setIndustries(rows || []));
    getCategories().then((rows) => alive && setCategories(rows || []));
    return () => {
      alive = false;
    };
  }, []);

  const byName = new Map(categories.map((category) => [category.name, category]));
  const shown = FEATURED_SLUGS.map((slug) => industries.find((industry) => industry.slug === slug)).filter(Boolean);
  const rest = industries.filter((industry) => !FEATURED_SLUGS.includes(industry.slug));

  return (
    <section id="industries" className="surface-kraft border-y border-border py-16 lg:py-24">
      <div className="shell">
        <Reveal>
          <p className="section-mark">06 / Industries</p>
          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 className="display-lg lg:col-span-6">
              Different industries.
              <br />
              Different demands.
            </h2>
            <p className="max-w-xl text-[1.0625rem] leading-relaxed text-muted-foreground lg:col-span-6">
              The application decides the board, the print and the pack format. These are the six sectors buyers bring to
              us most often.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 border-t border-foreground/25">
          {shown.map((industry, index) => (
            <Reveal key={industry.slug}>
              <IndustryPanel
                industry={industry}
                index={index}
                flip={index % 2 === 1}
                related={(industry.recommended || [])
                  .map((name) => byName.get(name))
                  .filter(Boolean)
                  .slice(0, 3)}
              />
            </Reveal>
          ))}
        </div>

        {rest.length > 0 && (
          <div className="mt-10 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="fig-caption">Also served</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {rest.map((industry) => (
                  <li key={industry.slug}>
                    <Link
                      to={`/industries/${industry.slug}`}
                      className="chip transition-colors hover:border-primary hover:text-primary"
                    >
                      {industry.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <Link to="/industries" className="link-arrow">
              Industry details ↗
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}