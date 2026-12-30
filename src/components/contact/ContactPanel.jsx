import { Info, Mail, MapPin, MessageCircle, Phone, Repeat } from 'lucide-react';
import { addressLine, telLink, whatsappLink } from '@/lib/brand';

function Block({ label, icon: Icon, children }) {
  return (
    <div className="border-t border-border px-5 py-5 lg:px-6">
      <p className="tech-label flex items-center gap-2">
        <Icon className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
        {label}
      </p>
      <div className="mt-3 text-[13.5px] leading-relaxed text-muted-foreground">{children}</div>
    </div>
  );
}

/**
 * Enquiry guidance beside the form. Only configured business details are ever
 * shown — where nothing is published the panel says so and points to the form,
 * so there is never a dead phone button or an invented address.
 */
export default function ContactPanel({ settings }) {
  const whatsapp = whatsappLink(settings?.whatsapp_number);
  const address = addressLine(settings);

  const channels = [
    settings?.phone && { label: settings.phone, href: telLink(settings.phone), icon: Phone },
    settings?.email && { label: settings.email, href: `mailto:${settings.email}`, icon: Mail },
    whatsapp && { label: 'WhatsApp enquiry', href: whatsapp, icon: MessageCircle, external: true },
  ].filter(Boolean);

  return (
    <div className="sheet">
      <div className="sheet-head">
        <span>Enquiry guidance</span>
        <span>B2B supply</span>
      </div>

      <Block label="Direct contact" icon={Phone}>
        {channels.length > 0 ? (
          <ul className="space-y-3">
            {channels.map((channel) => {
              const Icon = channel.icon;
              return (
                <li key={channel.label}>
                  <a
                    href={channel.href}
                    {...(channel.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                    className="flex items-center gap-2.5 text-foreground transition-colors hover:text-primary"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    {channel.label}
                  </a>
                </li>
              );
            })}
          </ul>
        ) : (
          <>
            <p>
              Direct contact details have not been published yet. Send your requirement through the enquiry form and the
              team will respond to the address you provide.
            </p>
            <a href="#enquiry-form" className="link-arrow mt-4">
              Send an enquiry
            </a>
          </>
        )}
      </Block>

      <Block label="Business location" icon={MapPin}>
        {address ? <p className="text-foreground">{address}</p> : <p>Full address and directions are shared on request.</p>}
        {settings?.map_embed_url && (
          <div className="mt-4 overflow-hidden border border-border">
            <iframe
              src={settings.map_embed_url}
              title="Business location"
              loading="lazy"
              className="h-52 w-full border-0"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        )}
      </Block>

      <Block label="Enquiry support" icon={Info}>
        <p>
          A complete specification is not required to enquire. Share what is already decided and the team reviews the
          requirement, identifies anything still to be confirmed and comes back on the relevant specifications.
        </p>
      </Block>

      <Block label="Bulk & repeat supply" icon={Repeat}>
        <p>
          Quantity and recurring supply requirements can be submitted for review. Share the quantity per cycle and how
          often it is needed, and the requirement is assessed for a supply plan.
        </p>
      </Block>
    </div>
  );
}