import { Vehicle, VehicleCategory } from "@/types";

/** Images live in public/images/fleet/<folder>/ as main.jpeg + interior-1/2.jpeg. */
const photos = (folder: string, v?: number, interiors = 2) => ({
  image: `/images/fleet/${folder}/main.jpeg${v ? `?v=${v}` : ""}`,
  gallery: Array.from({ length: interiors }, (_, i) => i + 1).map((n) => `/images/fleet/${folder}/interior-${n}.jpeg`),
});

const bus = (seats: number, name: string, description: string, extra: Partial<Vehicle> = {}): Vehicle => ({
  slug: `${seats}-seater-bus`,
  name,
  category: "bus",
  seatingCapacity: seats,
  ...photos(`${seats}-seater`),
  description,
  features: [
    "Air-conditioned, seats recline",
    "Holds luggage for a long tour",
    "Driver comes with the vehicle",
    "Used for baraats and student trips",
  ],
  ...extra,
});

export const vehicles: Vehicle[] = [
  {
    slug: "force-urbania-9-seater",
    name: "Force Urbania 9-Seater Business Class",
    category: "van",
    seatingCapacity: 9,
    ...photos("10-seater", 4),
    moreImages: ["/images/fleet/10-seater/interior-3.jpeg"],
    imagePosition: "50% 80%",
    pricePerKm: 40,
    description:
      "A nine-seat recliner cabin for guests who want to arrive at the fort or camp in comfort.",
    features: [
      "Recliner seats with armrests",
      "Air conditioning from the roof",
      "Space for bags overhead",
      "Driver comes with the vehicle",
    ],
  },
  {
    slug: "force-urbania-10-seater-premium",
    name: "Force Urbania 10-Seater Premium",
    category: "van",
    seatingCapacity: 10,
    ...photos("10-seater-premium", 2, 2),
    imagePosition: "50% 55%",
    pricePerKm: 35,
    description:
      "Leather-quilted seating for ten, a neat fit for two or three families.",
    features: [
      "Quilted seats for ten",
      "Roof AC",
      "Luggage room",
      "Driver comes with the vehicle",
    ],
  },
  {
    slug: "force-urbania-dx-15-seater",
    name: "Force Urbania DX 15-Seater (Air Suspension)",
    category: "van",
    seatingCapacity: 15,
    ...photos("15-seater", 3),
    moreImages: ["/images/fleet/15-seater/interior-3.jpeg"],
    imagePosition: "50% 95%",
    pricePerKm: 35,
    description:
      "Air suspension helps on the long desert stretches, with seats for fifteen.",
    features: [
      "Belted seats for fifteen",
      "Air-suspension ride",
      "Roof AC",
      "Driver comes with the vehicle",
    ],
  },
  {
    slug: "force-urbania-16-seater",
    name: "Force Urbania 16-Seater (Ordinary)",
    category: "van",
    seatingCapacity: 16,
    ...photos("16-seater", 2),
    imagePosition: "50% 72%",
    pricePerKm: 33,
    description:
      "The sixteen-seater for bigger tour groups heading to Sam or onward to the next city.",
    features: [
      "Pushback seats for sixteen",
      "Roof AC",
      "Charging points",
      "Driver comes with the vehicle",
    ],
  },
  bus(
    35,
    "35-Seater Bus (Up to 35 Seats)",
    "A bus for a mid-sized wedding side or school party.",
    {
      pricePerKm: 55,
      imagePosition: "50% 85%",
      image: "/images/fleet/35-seater/main.jpeg?v=2",
      gallery: ["/images/fleet/35-seater/interior-1.jpeg", "/images/fleet/35-seater/exterior-2.jpeg"],
    },
  ),
  bus(40, "40-Seater Luxury Coach (Up to 40 Seats)", "One coach for a tour group of up to forty.", { pricePerKm: 60 }),
  bus(
    50,
    "50-Seater Luxury Coach (Up to 50 Seats)",
    "Our largest, for big functions and yatras.",
    {
      pricePerKm: 65,
      imagePosition: "50% 90%",
      moreImages: ["/images/fleet/50-seater/interior-3.jpeg"],
      image: "/images/fleet/50-seater/main.jpeg?v=2",
    },
  ),
  {
    slug: "toyota-innova",
    name: "Toyota Innova",
    category: "car",
    seatingCapacity: 7,
    ...photos("innova"),
    pricePerKm: 16,
    description:
      "An SUV for a small family's fort and dune days.",
    features: [
      "Family seating",
      "AC and boot space",
      "Wedding decor on request",
      "Driver comes with the vehicle",
    ],
  },
  {
    slug: "toyota-innova-crysta",
    name: "Toyota Innova Crysta",
    category: "car",
    seatingCapacity: 7,
    ...photos("innova-crysta", 1),
    imagePosition: "50% 25%",
    pricePerKm: 16,
    description:
      "The more polished Innova for long transfers.",
    features: [
      "Leather seating",
      "AC and boot space",
      "Wedding decor on request",
      "Driver comes with the vehicle",
    ],
  },
  {
    slug: "toyota-fortuner",
    name: "Toyota Fortuner",
    category: "car",
    seatingCapacity: 7,
    ...photos("fortuner", 3),
    imagePosition: "50% 85%",
    pricePerKm: 25,
    description:
      "A commanding SUV for wedding arrivals and special guests.",
    features: [
      "Leather interior",
      "AC and boot space",
      "Smooth on highways",
      "Driver comes with the vehicle",
    ],
  },
  {
    slug: "toyota-rumion-7-seater",
    name: "Toyota Rumion (7 Seater)",
    category: "car",
    seatingCapacity: 7,
    ...photos("rumion", 1),
    imagePosition: "50% 75%",
    pricePerKm: 14,
    description:
      "Seven seats without heavy fuel use.",
    features: [
      "Leather seats",
      "AC cabin",
      "Fuel-efficient",
      "Driver comes with the vehicle",
    ],
  },
  {
    slug: "sedan-5-seater",
    name: "Sedan (5 Seater)",
    category: "car",
    seatingCapacity: 5,
    ...photos("sedan", 2, 2),
    imagePosition: "50% 55%",
    pricePerKm: 11,
    description:
      "A simple car for two to four people.",
    features: [
      "Five seats",
      "AC with boot",
      "Low per-km rate",
      "Driver comes with the vehicle",
    ],
  },
  {
    slug: "maruti-ertiga-7-seater",
    name: "Maruti Ertiga (7 Seater)",
    category: "car",
    seatingCapacity: 7,
    ...photos("ertiga", 1, 2),
    imagePosition: "70% 50%",
    pricePerKm: 11,
    description:
      "A practical people-carrier for a family with bags.",
    features: [
      "Seven seats",
      "AC cabin",
      "Easy on the budget",
      "Driver comes with the vehicle",
    ],
  },
];

export const vehicleGroups: { category: VehicleCategory; title: string; blurb: string }[] = [
  { category: "van", title: "Force Urbania", blurb: "9 to 16 seats — premium vans for families, corporates and wedding parties." },
  { category: "bus", title: "Mini Buses & Coaches", blurb: "35 to 50 seats — for large groups, baraats and institutional tours." },
  { category: "car", title: "Cars", blurb: "Comfortable SUVs for small families, executive travel and airport transfers." },
];
