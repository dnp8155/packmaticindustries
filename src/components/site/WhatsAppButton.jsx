import { Link } from 'react-router-dom';
import { MessageCircle, Phone } from 'lucide-react';
import { companyName, telLink, whatsappLink } from '@/lib/brand';
import { cn } from '@/lib/utils';

/**
 * Reusable WhatsApp action. Renders nothing when no business number is configured,
 * so a missing setting never produces a dead button.
 */
export default function WhatsAppButton({ settings, message, label = 'WhatsApp us', variant = 'solid', className = '' }) {
  const href = whatsappLink(settings?.whatsapp_number, message || `Hello ${companyName(settings)}, I would like to enquire about packaging.`);
  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={cn(
        'btn',
        variant === 'solid' && 'border-transparent bg-success text-success-foreground',
        variant === 'outline' && 'btn-ghost-light',
        variant === 'light' && 'btn-ghost',
        className
      )}
    >
      <MessageCircle className="h-4 w-4" />
      {label}
    </a>
  );
}

/** Desktop floating contact control + mobile action bar. */
export function ContactDock({ settings }) {
  const whatsapp = whatsappLink(settings?.whatsapp_number);
  return (
    <>
      <a
        href={whatsapp || telLink(settings?.phone) || '#/contact'}
        target={whatsapp ? '_blank' : undefined}
        rel={whatsapp ? 'noreferrer' : undefined}
        className="fixed bottom-6 right-6 z-40 hidden h-14 w-14 place-items-center bg-success text-success-foreground shadow-lift-lg transition-transform hover:-translate-y-1 lg:grid"
        aria-label={whatsapp ? 'Chat on WhatsApp' : 'Contact us'}
      >
        {whatsapp ? <MessageCircle className="h-6 w-6" /> : <Phone className="h-5 w-5" />}
      </a>

      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-2 border-t border-border bg-background/95 px-4 py-3 backdrop-blur-xl lg:hidden">
        {whatsapp ? (
          <a href={whatsapp} target="_blank" rel="noreferrer" className="btn-ghost flex-1">
            WhatsApp
          </a>
        ) : (
          <a href={telLink(settings?.phone) || 'mailto:'} className="btn-ghost flex-1">
            {settings?.phone || 'Contact'}
          </a>
        )}
        <Link to="/request-quote" className="btn-signal flex-1">
          Request a Quote
        </Link>
      </div>
    </>
  );
}