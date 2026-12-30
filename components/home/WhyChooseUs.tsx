import { HeadingDivider } from "@/components/shared/HeadingDivider";
import { BadgeIndianRupee, Clock, ShieldCheck, UserCheck } from "lucide-react";
import { GradientText } from "@/components/shared/GradientText";

const points = [
  {
    icon: ShieldCheck,
    title: "Desert-Road Drivers",
    description: "A background-checked driver takes you through the old city lanes and out on the long desert highway.",
  },
  {
    icon: BadgeIndianRupee,
    title: "Clear Quote First",
    description: "You see what you pay for fuel, toll and the driver before saying yes.",
  },
  {
    icon: Clock,
    title: "Met on Arrival",
    description: "Share your train or flight details and we plan the pickup around it. Multi-day trips have one contact.",
  },
  {
    icon: UserCheck,
    title: "Your Group Stays Together",
    description: "Up to 16 seats in one Urbania, so nobody follows in a second car.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="section bg-muted/40">
      <div className="container">
        <h2 className="text-center text-xl font-bold tracking-tight text-pretty md:text-balance md:text-3xl">
          Travel the Desert <GradientText>Without Worry</GradientText>
        </h2>
        <HeadingDivider className="mt-3" />
        <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {points.map((point) => (
            <div key={point.title} className="relative overflow-hidden rounded-2xl p-[1.5px]">
              {/* Oversized conic-gradient rotating behind the card; only the p-[1.5px] sliver
                  around the edge peeks through, so a comet of light visibly travels the border. */}
              <div
                className="animate-border-spin absolute inset-[-150%]"
                style={{
                  backgroundImage:
                    "conic-gradient(from 0deg, transparent 0%, transparent 70%, hsl(var(--primary)) 85%, #E6C789 93%, transparent 100%)",
                }}
                aria-hidden="true"
              />
              <div className="relative h-full rounded-2xl border border-primary/20 bg-background p-5">
                <point.icon className="h-7 w-7 text-primary" aria-hidden="true" />
                <h3 className="mt-3 font-semibold">{point.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{point.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
