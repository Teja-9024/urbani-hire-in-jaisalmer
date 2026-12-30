import { mainSite } from "@/lib/main-site";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { siteConfig } from "@/data/site";
import { telHref, defaultWhatsAppLink } from "@/lib/whatsapp";

const stats = [
  { value: "24×7", label: "phone and WhatsApp help" },
  { value: "0%", label: "middleman fee, you deal with us" },
];

export function CTASection({
  title = "Coming to Jaisalmer? Book your ride early",
  description = "Tell us your arrival point, dates, places to see and group size. We usually send a quote within minutes.",
  showForm = true,
}: {
  title?: string;
  description?: string;
  showForm?: boolean;
}) {
  return (
    <section className="bg-[#0f1f3d] py-10 text-white md:py-14">
      <div className="container grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold">Plan your Jaisalmer trip</p>
          <h2 className="mt-3 max-w-lg text-pretty md:text-balance font-serif text-xl font-bold leading-tight sm:text-3xl md:text-[2.3rem]">{title}</h2>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-white/75">{description}</p>

          <dl className="mt-6 flex flex-wrap gap-x-9 gap-y-3">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="font-serif text-2xl font-bold text-gold">{s.value}</dt>
                <dd className="mt-0.5 text-xs text-white/70">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Ticket-style card */}
        <div className="mx-auto w-full max-w-sm lg:mx-0 lg:justify-self-center lg:rotate-[2deg]">
          <div className="relative flex rounded-2xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.7)]">
            <div className="flex w-12 shrink-0 items-center justify-center rounded-l-2xl border-r-2 border-dashed border-white/60 bg-primary">
              <span className="rotate-180 font-serif text-xs font-bold uppercase tracking-[0.4em] text-white [writing-mode:vertical-rl]">
                Book now
              </span>
            </div>

            {/* Notches where the ticket stub is torn off */}
            <span aria-hidden="true" className="absolute left-12 top-0 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0f1f3d]" />
            <span aria-hidden="true" className="absolute bottom-0 left-12 h-6 w-6 -translate-x-1/2 translate-y-1/2 rounded-full bg-[#0f1f3d]" />

            <div className="flex-1 rounded-r-2xl bg-[#FBF5E9] p-5 text-center text-secondary sm:p-6">
              <h3 className="font-serif text-xl font-bold">Get your Jaisalmer quote</h3>
              <p className="mt-1.5 text-[13px] text-secondary/70">
                WhatsApp is the quickest way. Send your dates and headcount.
              </p>

              <div className="mt-4 space-y-2.5">
                <a
                  href={defaultWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 items-center justify-center gap-2 rounded-xl bg-[#25D366] text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#1ebe5b] hover:shadow-lg"
                >
                  <WhatsAppIcon className="h-5 w-5" aria-hidden="true" />
                  Book on WhatsApp
                </a>
                <a
                  href={telHref()}
                  className="flex h-11 items-center justify-center gap-2 rounded-xl bg-secondary text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-secondary/90 hover:shadow-lg"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call {siteConfig.phoneDisplay}
                </a>
              </div>

              {showForm && (
                <Link
                  href={mainSite("/contact")}
                  className="group mt-3.5 inline-flex items-center gap-1 text-[13px] font-semibold text-primary hover:underline"
                >
                  Prefer the contact page?
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
