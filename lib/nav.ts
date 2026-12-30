import { mainSite } from "@/lib/main-site";
import { vehicles } from "@/data/vehicles";
import { taxiRoutePath, taxiRoutes } from "@/data/taxi-routes";
import type { VehicleCategory } from "@/types";

export interface NavLink {
  label: string;
  href: string;
}

export interface NavItem extends NavLink {
  /** Small grey heading shown at the top of the dropdown panel. */
  menuTitle?: string;
  children?: readonly NavLink[];
  /** Titled columns for a wide menu, used instead of the plain list on desktop and mobile. */
  columns?: readonly { title: string; links: readonly NavLink[] }[];
}

interface NavCity {
  name: string;
  slug: string;
}

const cityLinks = (
  cities: readonly NavCity[],
  label: (city: string) => string,
  href: (slug: string) => string,
): NavLink[] => cities.map((c) => ({ label: label(c.name), href: href(c.slug) }));

// Built from the fleet data, so the menu always matches the vehicles we actually have.
const vehicleLinks = (category: VehicleCategory): NavLink[] =>
  vehicles
    .filter((v) => v.category === category)
    .map((v) => ({ label: v.name.replace(/^Force Urbania | \([^)]*\)/g, ""), href: mainSite(`/fleet/${v.slug}`) }));

const jaipur = { name: "Jaipur", slug: "jaipur" };
const udaipur = { name: "Udaipur", slug: "udaipur" };
const mountAbu = { name: "Mount Abu", slug: "mount-abu" };
const jodhpur = { name: "Jodhpur", slug: "jodhpur" };
const jaisalmer = { name: "Jaisalmer", slug: "jaisalmer" };
const bikaner = { name: "Bikaner", slug: "bikaner" };
const delhi = { name: "Delhi", slug: "delhi" };
const agra = { name: "Agra", slug: "agra" };
const pushkar = { name: "Pushkar", slug: "pushkar" };

const rajasthanCities = [jaipur, udaipur, mountAbu, jodhpur, jaisalmer, bikaner];

const taxiCityLinks = cityLinks(
  rajasthanCities,
  (c) => `Taxi Service in ${c}`,
  (s) => mainSite(`/taxi-services/taxi-service-in-${s}`),
);

const tripLinks = (kind: "one-way" | "temple"): NavLink[] =>
  taxiRoutes.filter((r) => r.kind === kind).map((r) => ({ label: `${r.from} to ${r.to}`, href: mainSite(taxiRoutePath(r)) }));

export const primaryNav: readonly NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Tour Packages",
    href: mainSite("/rajasthan-tours"),
    menuTitle: "Tour Packages",
    children: cityLinks(
      [...rajasthanCities, delhi, agra, pushkar],
      (c) => `${c} Tour`,
      (s) => mainSite(`/rajasthan-tours/${s}-tour`),
    ),
  },
  {
    label: "Bus-Services",
    href: mainSite("/bus-services"),
    menuTitle: "Bus Services",
    children: [
      ...vehicleLinks("bus"),
      ...cityLinks(
        rajasthanCities,
        (c) => `Mini-Bus Service in ${c}`,
        (s) => mainSite(`/bus-services/mini-bus-service-in-${s}`),
      ),
    ],
  },
  {
    label: "Force Urbania",
    href: mainSite("/urbania-hire"),
    menuTitle: "Force Urbania",
    children: [
      ...vehicleLinks("van"),
      ...cityLinks(
        [delhi, jaipur, udaipur, mountAbu, jodhpur, jaisalmer, bikaner, agra, pushkar],
        (c) => `Force Urbania in ${c}`,
        (s) => mainSite(`/urbania-hire/${s}`),
      ),
    ],
  },
  {
    label: "Innova & Taxi",
    href: mainSite("/taxi-services"),
    menuTitle: "Taxi Services",
    children: [...vehicleLinks("car"), ...taxiCityLinks],
    columns: [
      { title: "Our Cars", links: vehicleLinks("car") },
      { title: "Outstation Taxi", links: taxiCityLinks },
      {
        title: "Sightseeing",
        links: cityLinks(
          rajasthanCities,
          (c) => `${c} Sightseeing`,
          (s) => mainSite(`/rajasthan-tours/${s}-tour`),
        ),
      },
      { title: "One Way Taxi", links: tripLinks("one-way") },
      { title: "Temple Taxi", links: tripLinks("temple") },
    ],
  },
  {
    label: "Tempo Traveller",
    href: mainSite("/tempo-traveller"),
    menuTitle: "Tempo Traveller",
    children: [
      ...vehicleLinks("van"),
      ...cityLinks(
        rajasthanCities,
        (c) => `Tempo Traveller in ${c}`,
        (s) => mainSite(`/tempo-traveller/tempo-traveller-in-${s}`),
      ),
    ],
  },
  { label: "Blog", href: mainSite("/blog") },
  { label: "Contact", href: mainSite("/contact") },
];
