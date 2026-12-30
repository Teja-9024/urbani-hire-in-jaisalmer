// All pages other than the home page live on the main website, so the two domains never
// publish the same content twice.
export const MAIN_SITE_URL = "https://www.ckptours.com";

/** Sections served by the main website. next.config.ts redirects each of them there. */
export const MAIN_SITE_SECTIONS = [
  "about",
  "blog",
  "bus-services",
  "contact",
  "faq",
  "fleet",
  "pricing",
  "rajasthan-tours",
  "routes",
  "services",
  "taxi-services",
  "tempo-traveller",
  "urbania-hire",
];

/** Link to a page: "/" stays on this website, every other path goes to the main website. */
export const mainSite = (path: string) => (path === "/" ? path : `${MAIN_SITE_URL}${path}`);
