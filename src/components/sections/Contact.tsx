import { ArrowUpRight, Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { gym } from "@/lib/gym";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-16 border-b border-white/10 bg-background py-20 sm:scroll-mt-20 md:py-28">
      <div className="container mx-auto grid grid-cols-1 items-start gap-10 px-6 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="mb-8 font-display text-5xl font-bold uppercase tracking-tight md:text-7xl">Visit FCG</h2>
          <div className="mb-8 overflow-hidden border border-white/10 bg-card">
            <iframe
              title="Google Maps location for Fitness Club Gym, Manish Nagar"
              src={gym.mapsEmbedUrl}
              className="block h-60 w-full border-0 sm:h-72"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <div className="space-y-7">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
              <div>
                <h3 className="mb-1 font-bold">Manish Nagar branch</h3>
                <address className="not-italic leading-relaxed text-foreground/75">
                  {gym.address[0]}<br />{gym.address[1]}
                </address>
                <a href={gym.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-brand hover:underline">
                  Get directions <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
              <div>
                <h3 className="mb-1 font-bold">Listed opening hours</h3>
                <p className="leading-relaxed text-foreground/75">Mon–Sat · 6 AM–1 PM and 4 PM–10 PM<br />Sunday · Closed</p>
                <p className="mt-1 text-sm text-foreground/65">Confirm hours with the gym before visiting.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="border border-white/10 bg-card p-6 sm:p-10">
          <h3 className="mb-4 font-display text-3xl font-bold uppercase tracking-tight sm:text-4xl">Membership enquiries</h3>
          <p className="mb-7 max-w-md leading-relaxed text-foreground/75">Chat with the Manish Nagar team about plans, class timings or a visit.</p>
          <Button asChild className="h-12 w-full rounded-none bg-brand px-3 text-xs font-bold uppercase tracking-wide text-background hover:bg-brand/85 sm:w-fit sm:px-4 sm:text-sm">
            <a href={gym.whatsappUrl} target="_blank" rel="noopener noreferrer"><MessageCircle aria-hidden="true" /> Message on WhatsApp</a>
          </Button>
          <a href={gym.phoneUrl} className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-foreground/85 hover:text-brand sm:flex">
            <Phone size={17} aria-hidden="true" /> {gym.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
