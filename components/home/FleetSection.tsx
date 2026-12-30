import { mainSite } from "@/lib/main-site";
import { HeadingDivider } from "@/components/shared/HeadingDivider";
import { vehicleGroups, vehicles } from "@/data/vehicles";
import Link from "next/link";
import { FleetSlider } from "@/components/shared/FleetSlider";
import { GradientText } from "@/components/shared/GradientText";
import type { VehicleCategory } from "@/types";

const GROUP_LINK: Record<VehicleCategory, string> = {
  van: mainSite("/urbania-hire"),
  bus: mainSite("/bus-services"),
  car: mainSite("/taxi-services"),
};

export function FleetSection() {
  const groups = vehicleGroups
    .map((group) => ({ ...group, items: vehicles.filter((v) => v.category === group.category) }))
    .filter((group) => group.items.length > 0);

  return (
    <section id="fleet" className="section scroll-mt-20">
      <div className="container">
        <div className="flex flex-col items-center gap-3 text-center">
          <h2 className="text-xl font-bold tracking-tight text-pretty md:text-balance md:text-3xl">
            Choose a Vehicle for{" "}
            <GradientText>Jaisalmer</GradientText>
          </h2>
          <HeadingDivider />
          <p className="max-w-[820px] text-pretty md:text-balance text-sm leading-6 text-[#334155] md:text-base md:leading-7">
            Match the seats to your party: Urbania for most groups, a coach for large ones, a car for a few.
          </p>
        </div>

        {groups.map((group) => (
          <div key={group.category} className="mt-10">
            <div className="mb-5 flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <h3 className="text-lg font-bold leading-tight md:text-2xl">{group.title}</h3>
                <span aria-hidden="true" className="h-0.5 w-5 shrink-0 rounded-full bg-primary/50" />
              </div>
              <Link href={GROUP_LINK[group.category]} className="shrink-0 text-sm font-semibold text-primary hover:underline">
                View All <span aria-hidden="true">→</span>
              </Link>
            </div>
            <FleetSlider vehicles={group.items} label={group.title} />
          </div>
        ))}
      </div>
    </section>
  );
}
