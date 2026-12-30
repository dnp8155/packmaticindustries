import { Check } from 'lucide-react';

/** Confirmation shown only after the enquiry backend has stored the requirement. */
export default function EnquirySuccess({ reference, onReset }) {
  return (
    <div className="sheet p-7 lg:p-10">
      <span className="grid h-12 w-12 place-items-center bg-success text-success-foreground">
        <Check className="h-6 w-6" />
      </span>
      <h2 className="display-sm mt-6">Enquiry received</h2>
      <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground">
        Thank you. Your requirement is with our team, who will review it and come back on the available options.
      </p>

      {reference && (
        <div className="mt-6 border border-border bg-secondary/60 p-4">
          <p className="tech-label">Enquiry reference</p>
          <p className="mt-1.5 font-mono text-lg tracking-[0.08em] text-foreground">{reference}</p>
        </div>
      )}

      <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
        Quote this reference in any follow-up so the team can find your requirement straight away.
      </p>

      <button type="button" onClick={onReset} className="btn-ghost mt-7">
        Send another enquiry
      </button>
    </div>
  );
}