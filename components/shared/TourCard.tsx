import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

interface TourCardProps {
  href: string;
  image: string;
  heading: string;
  eyebrow: string;
  description: string;
  /** Shows the orange "Popular" badge in the top-right corner. */
  popular?: boolean;
}

export function TourCard({ href, image, heading, eyebrow, description, popular = false }: TourCardProps) {
  return (
    <Link
      href={href}
      className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-2xl bg-gradient-to-br from-secondary via-secondary to-primary shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
    >
      {/* text-transparent hides the alt text (and keeps the gradient visible) if a photo is missing */}
      <Image
        src={image}
        alt={`${heading} by private vehicle`}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        className="object-cover text-transparent transition-transform duration-500 group-hover:scale-110"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/10"
      />

      {popular && (
        <span className="absolute right-3 top-3 rounded-full bg-gradient-to-r from-[#EA580C] to-[#FB923C] px-3 py-1 text-xs font-bold text-white shadow-md">
          Popular
        </span>
      )}

      <div className="relative flex items-end justify-between gap-3 p-4 text-white sm:p-5">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/80">{eyebrow}</p>
          <h3 className="mt-1 font-display text-xl font-bold leading-tight [text-shadow:0_2px_8px_rgba(0,0,0,0.5)]">
            {heading}
          </h3>
          <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-white/85">
            {description}
          </p>
        </div>
        <span
          aria-hidden="true"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/50 bg-white/10 backdrop-blur-sm transition-colors duration-300 group-hover:border-primary group-hover:bg-primary"
        >
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}
