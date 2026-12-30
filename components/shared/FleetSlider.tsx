import { CardCarousel } from "@/components/shared/CardCarousel";
import { FleetCard } from "@/components/shared/FleetCard";
import type { Vehicle } from "@/types";

/** Vehicle cards in one row: a plain grid for one or two, otherwise a sliding carousel. */
export function FleetSlider({ vehicles, label }: { vehicles: Vehicle[]; label: string }) {
  const cards = vehicles.map((vehicle) => <FleetCard key={vehicle.slug} vehicle={vehicle} />);
  if (vehicles.length < 3) return <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{cards}</div>;
  return (
    <CardCarousel
      label={label}
      itemClassName="flex w-[90%] [&>*]:w-full sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]"
    >
      {cards}
    </CardCarousel>
  );
}
