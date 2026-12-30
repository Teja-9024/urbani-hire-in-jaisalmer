/** One-way and temple taxi trips. Distances and times are approximate road figures. */
export interface TaxiRoute {
  slug: string;
  from: string;
  to: string;
  km: number;
  hours: string;
  kind: "one-way" | "temple";
  /** What makes this trip different, shown on its page. */
  note: string;
}

const route = (kind: TaxiRoute["kind"], from: string, to: string, km: number, hours: string, note: string): TaxiRoute => ({
  slug: `${from}-to-${to}-taxi`.toLowerCase().replace(/\s+/g, "-"),
  from,
  to,
  km,
  hours,
  kind,
  note,
});

export const taxiRoutes: TaxiRoute[] = [
  route("one-way", "Jaipur", "Delhi", 280, "5-6 hours", "A common drop for flights and trains from Delhi, on a busy highway where an early start helps."),
  route("one-way", "Jaipur", "Agra", 240, "4-5 hours", "The usual second leg of the Golden Triangle, with Fatehpur Sikri on the way if you want a stop."),
  route("one-way", "Jaipur", "Bikaner", 335, "6-7 hours", "A highway run through the Shekhawati side of Rajasthan into the desert city."),
  route("one-way", "Jaipur", "Udaipur", 395, "7-8 hours", "A long day's drive to the City of Lakes, with Ajmer or Chittorgarh as possible breaks."),
  route("one-way", "Jaipur", "Jodhpur", 340, "6 hours", "Connects the Pink City and the Blue City, with an optional detour to Pushkar."),
  route("one-way", "Jaipur", "Ajmer", 135, "2-3 hours", "A short, easy drop for Ajmer Sharif and onward travel to Pushkar."),
  route("one-way", "Bikaner", "Jaipur", 335, "6-7 hours", "Handy for flights, trains and appointments in the state capital."),
  route("one-way", "Bikaner", "Jodhpur", 250, "4-5 hours", "A straightforward desert highway drive through Nagaur district."),
  route("one-way", "Bikaner", "Jaisalmer", 330, "5-6 hours", "Desert highway all the way, popular with tour groups and families."),
  route("one-way", "Bikaner", "Delhi", 450, "8-9 hours", "A long drive, so most travellers start early and plan a lunch break."),
  route("temple", "Bikaner", "Deshnoke", 30, "45 minutes", "For darshan at the Karni Mata Temple, usually done as a half-day round trip."),
  route("temple", "Bikaner", "Salasar Balaji", 175, "3 hours", "A popular same-day darshan trip for families from Bikaner."),
  route("temple", "Bikaner", "Ramdevra", 185, "3-4 hours", "For Baba Ramdev's temple, especially busy during the Bhadrapada fair."),
  route("temple", "Jaipur", "Khatu Shyam", 80, "2 hours", "A same-day darshan trip; start early on Ekadashi and weekends."),
  route("temple", "Jaipur", "Salasar Balaji", 170, "3-4 hours", "Often combined with Khatu Shyam in a single long day."),
  route("temple", "Jaipur", "Mehandipur Balaji", 105, "2-3 hours", "A short drive on the Agra road, comfortable as a same-day return."),
];

export const taxiRoutePath = (r: TaxiRoute) => `/taxi-services/route/${r.slug}`;
