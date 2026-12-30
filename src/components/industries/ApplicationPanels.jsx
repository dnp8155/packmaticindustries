import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Image } from '@/components/ui/image';
import Reveal from '@/components/site/Reveal';
import { APPLICATION_PANELS } from '@/lib/industries';

/**
 * Application panels — the consideration before the box. Each panel explains
 * one situation a pack has to answer and links to the real range behind it.
 * No client names, outcomes or figures appear here.
 */
export default function ApplicationPanels() {
  const [feature, ...rest] = APPLICATION_PANELS;

  return (
    <section className="border-b border-border py-20 lg:py-28">
      <div className="shell">
        <Reveal>
          <p className="section-mark">07 / Applications</p>
          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 className="display-lg lg:col-span-6">
              Understand the application
              <br />
              before the box.
            </h2>
            <p className="max-w-xl text-[1.0625rem] leading-relaxed text-muted-foreground lg:col-span-6">
              Five situations decide almost every packaging brief. Each one changes the format, the board and the print — read
              them as the questions we ask, not as case studies.
            </p>
          </div>
        </Reveal>

        <Reveal className="mt-12" delay={60}>
          <article className="surface-obsidian relative grid overflow-hidden text-void-foreground lg:grid-cols-12">
            <div aria-hidden="true" className="absolute inset-0 grid-field-dark opacity-50" />
            <figure className="relative lg:col-span-7">
              <Image
                src={feature.image}
                alt={feature.title}
                className="h-full min-h-[260px] w-full object-cover lg:min-h-[420px]"
                fittingType="fill"
              />
              <span aria-hidden="true" className="grain-layer" />
            </figure>
            <div className="relative flex flex-col justify-center p-7 lg:col-span-5 lg:p-10">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">{feature.label}</p>
              <h3 className="display-md mt-4 text-white">{feature.title}</h3>
              <p className="mt-4 text-[15px] leading-relaxed text-white/65">{feature.body}</p>
              <Link to={feature.to} className="link-arrow mt-7 self-start">
                {feature.linkLabel} ↗
              </Link>
            </div>
          </article>
        </Reveal>

        <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {rest.map((panel, index) => (
            <Reveal key={panel.label} delay={index * 60}>
              <article className="group flex h-full flex-col">
                <Link to={panel.to} className="block overflow-hidden border border-border bg-void">
                  <Image
                    src={panel.image}
                    alt={panel.title}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    fittingType="fill"
                  />
                </Link>
                <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.18em] text-primary">{panel.label}</p>
                <h3 className="mt-2.5 font-display text-[1.1rem] font-medium leading-tight">{panel.title}</h3>
                <p className="mt-3 flex-1 text-[13.5px] leading-relaxed text-muted-foreground">{panel.body}</p>
                <Link
                  to={panel.to}
                  className="mt-5 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-primary"
                >
                  {panel.linkLabel}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}