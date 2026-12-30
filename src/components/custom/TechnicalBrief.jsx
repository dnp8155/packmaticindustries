import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import Reveal from '@/components/site/Reveal';

/** 06 — what a brief needs, and the fact that it does not need all of it. */
const BRIEF_ITEMS = [
  ['Product to be packed', 'Weight, fragility, shape and how it will be handled.'],
  ['Internal or external dimensions', 'The size you need, in mm, cm or inches.'],
  ['Approximate quantity', 'A first run, a repeat volume, or a rough figure.'],
  ['Material preference', 'Kraft, corrugated, carton board, or advise me.'],
  ['Printing and branding', 'Plain, one colour, multi-colour or full colour.'],
  ['Finishing', 'Matte, gloss, lamination, inserts or a special treatment.'],
  ['Intended application', 'Shipping, storage, retail, food or product protection.'],
  ['Special requirements', 'Anything else the pack has to answer.'],
];

const PARTIAL_BRIEF = `/request-quote?${new URLSearchParams({
  box_type: 'Not sure — need advice',
  source: 'custom-partial-brief',
}).toString()}`;

export default function TechnicalBrief({ onStart }) {
  return (
    <section className="border-b border-border py-20 lg:py-28">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-14">
        <Reveal className="lg:col-span-5">
          <p className="section-mark">06 / Technical requirement brief</p>
          <h2 className="display-lg mt-6">
            A short brief
            <br />
            is enough to start.
          </h2>
          <p className="mt-6 max-w-lg text-[1.0625rem] leading-relaxed text-muted-foreground">
            You do not need a finished specification. Share what you know and mark the rest as uncertain — everything you
            leave open is reviewed with you before a quotation is issued.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <button type="button" onClick={onStart} className="btn-signal inline-flex items-center gap-2">
              Open the configuration studio
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link to={PARTIAL_BRIEF} className="link-arrow inline-flex items-center gap-2">
              <MessageCircle className="h-3.5 w-3.5" />
              Send a partial brief
            </Link>
          </div>

          <p className="mt-7 text-[12.5px] leading-relaxed text-muted-foreground">
            Sending a partial brief opens the enquiry form with the technical fields left open, so our team can ask for
            whatever is missing rather than you having to guess it now.
          </p>
        </Reveal>

        <Reveal className="lg:col-span-7" delay={60}>
          <div className="sheet">
            <div className="sheet-head">
              <span>Requirement brief</span>
              <span>Eight fields · all optional but one</span>
            </div>
            <dl className="px-5 lg:px-7">
              {BRIEF_ITEMS.map(([label, value]) => (
                <div key={label} className="ledger-row">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">{label}</dt>
                  <dd className="text-[14px] leading-relaxed text-foreground/80">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="border-t border-border px-5 py-5 lg:px-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-primary">The only field we need</p>
              <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
                Something to pack, and a way to reach you. Everything else can be confirmed in conversation.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}